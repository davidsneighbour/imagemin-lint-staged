import { jest, describe, it, expect } from '@jest/globals';
import path from 'node:path';
import { cp, mkdtemp, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { minifyFile } from '../lib/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FIXTURE_DIR = path.resolve(__dirname, '__fixtures__');
const FILENAMES = ['test.gif', 'test.jpg', 'test.png', 'test.svg'];

const writeTempFile = async (filename, contents) => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'imagemin-lint-staged-test-'));
  const filepath = path.join(tempDir, filename);
  await writeFile(filepath, contents);
  return filepath;
};

const writeTempSvg = (contents) => writeTempFile('image.svg', contents);

const solidImage = (background, width = 40, height = 20) =>
  sharp({ create: { width, height, channels: 3, background } });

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
      expect(after.every((entry, index) => entry.size < before[index].size)).toBe(true);

      const byName = Object.fromEntries(after.map((e) => [e.filename, e]));

      expect(byName['test.svg'].contents).toContain('viewBox="0 0 360 334.99"');
      expect(byName['test.svg'].contents).not.toContain('<!--');

      await readdir(tempDir);
    });

    it('keeps all frames, delays, and the loop count of animated GIF files', async () => {
      const frames = await Promise.all(
        ['red', 'lime', 'blue'].map((colour) => solidImage(colour).png().toBuffer())
      );
      const filepath = await writeTempFile(
        'animated.gif',
        await sharp(frames, { join: { animated: true } })
          .gif({ delay: [100, 200, 300], loop: 2 })
          .toBuffer()
      );

      await minifyFile(filepath);

      const contents = await readFile(filepath);
      const metadata = await sharp(contents, { animated: true }).metadata();
      expect(metadata).toMatchObject({ pages: 3, pageHeight: 20, delay: [100, 200, 300], loop: 2 });

      const lastFrame = await sharp(contents, { page: 2 }).removeAlpha().raw().toBuffer();
      expect([...lastFrame.subarray(0, 3)]).toEqual([0, 0, 255]);
    });

    it.each(['jpeg', 'png'])('applies the EXIF orientation to %s files', async (format) => {
      // Red on the left and blue on the right. Orientation 6 means: rotate 90 degrees clockwise.
      const source = await solidImage('red')
        .composite([{ input: await solidImage('blue', 20, 20).png().toBuffer(), left: 20, top: 0 }])
        .withMetadata({ orientation: 6 })
        .toFormat(format)
        .toBuffer();
      const filepath = await writeTempFile(`rotated.${format}`, source);

      await minifyFile(filepath);

      const { data, info } = await sharp(await readFile(filepath))
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      const [topRed, , topBlue] = data;
      const [bottomRed, , bottomBlue] = data.subarray(-3);
      expect([info.width, info.height]).toEqual([20, 40]);
      expect(topRed).toBeGreaterThan(topBlue);
      expect(bottomBlue).toBeGreaterThan(bottomRed);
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
