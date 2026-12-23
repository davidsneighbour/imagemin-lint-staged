import { jest, describe, it, expect } from '@jest/globals';
import path from 'node:path';
import { cp, mkdtemp, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FIXTURE_DIR = path.resolve(__dirname, '__fixtures__');
const FILENAMES = ['test.gif', 'test.jpg', 'test.png', 'test.svg'];

jest.unstable_mockModule('sharp', () => ({
  default: (buffer) => ({
    jpeg: (_options) => ({
      toBuffer: () => Promise.resolve(Buffer.concat([buffer, Buffer.from('\n/* sharp:jpeg */')])),
    }),
    png: (_options) => ({
      toBuffer: () => Promise.resolve(Buffer.concat([buffer, Buffer.from('\n/* sharp:png */')])),
    }),
    gif: (_options) => ({
      toBuffer: () => Promise.resolve(Buffer.concat([buffer, Buffer.from('\n/* sharp:gif */')])),
    }),
  }),
}));

const { minifyFile } = await import('../lib/index.js');

const writeTempSvg = async (contents) => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'imagemin-lint-staged-test-'));
  const filepath = path.join(tempDir, 'image.svg');
  await writeFile(filepath, contents);
  return filepath;
};

describe('index module', () => {
  describe('minifyFile function', () => {
    it('optimizes staged image files in place', async () => {
      const tempDir = await mkdtemp(path.join(os.tmpdir(), 'imagemin-lint-staged-test-'));
      await Promise.all(
        FILENAMES.map((filename) =>
          cp(path.join(FIXTURE_DIR, filename), path.join(tempDir, filename))
        )
      );

      const before = await Promise.all(
        FILENAMES.map(async (filename) => {
          const filepath = path.join(tempDir, filename);
          const [contents, { size }] = await Promise.all([readFile(filepath), stat(filepath)]);
          return { filename, size, contents: contents.toString('utf8') };
        })
      );

      await Promise.all(FILENAMES.map((filename) => minifyFile(path.join(tempDir, filename))));

      const after = await Promise.all(
        FILENAMES.map(async (filename) => {
          const filepath = path.join(tempDir, filename);
          const [contents, { size }] = await Promise.all([readFile(filepath), stat(filepath)]);
          return { filename, size, contents: contents.toString('utf8') };
        })
      );

      expect(after).not.toEqual(before);
      // The sharp mock appends a marker, but SVGO is real and must make the file smaller.
      expect(
        after.every((entry, index) =>
          entry.filename === 'test.svg'
            ? entry.size < before[index].size
            : entry.size > before[index].size
        )
      ).toBe(true);

      const byName = Object.fromEntries(after.map((e) => [e.filename, e]));

      expect(byName['test.gif'].contents).toContain('/* sharp:gif */');
      expect(byName['test.jpg'].contents).toContain('/* sharp:jpeg */');
      expect(byName['test.png'].contents).toContain('/* sharp:png */');
      expect(byName['test.svg'].contents).toContain('viewBox="0 0 360 334.99"');
      expect(byName['test.svg'].contents).not.toContain('<!--');

      await readdir(tempDir);
    });

    it('keeps the viewBox, IDs, and descriptions without SVGO warnings', async () => {
      const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
      const filepath = await writeTempSvg(
        '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10"><!-- x --><desc>Text</desc><path id="keep" d="M0 0h1v1z"/></svg>'
      );

      await minifyFile(filepath);

      const contents = await readFile(filepath, 'utf8');
      expect(contents).toContain('viewBox="0 0 10 10"');
      expect(contents).toContain('id="keep"');
      expect(contents).toContain('<desc>Text</desc>');
      expect(contents).not.toContain('<!--');
      expect(warn).not.toHaveBeenCalled();
      warn.mockRestore();
    });

    it.each([
      ['an empty file', ''],
      ['plain text', 'hello'],
      ['invalid XML', '<svg xmlns="http://www.w3.org/2000/svg"><g></svg>'],
      ['a different root element', '<html><body><svg></svg></body></html>'],
    ])('leaves %s with an .svg extension unchanged', async (_name, source) => {
      const filepath = await writeTempSvg(source);

      await minifyFile(filepath);

      expect(await readFile(filepath, 'utf8')).toBe(source);
    });
  });
});
