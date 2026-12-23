import { readFile, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { cosmiconfig } from 'cosmiconfig';
import sharp from 'sharp';
import { optimize } from 'svgo';

const explorer = cosmiconfig('imagemin-lint-staged');

const defaultConfig = {
  jpeg: {
    progressive: true,
    quality: 85,
  },
  png: {
    compressionLevel: 9,
  },
  gif: {
    effort: 10,
  },
  svgo: {
    plugins: [
      {
        name: 'preset-default',
        params: {
          overrides: {
            cleanupIds: false,
            removeDesc: false,
          },
        },
      },
    ],
  },
};

let configPromise;

const getCachedConfig = () => {
  configPromise = configPromise || explorer.search().then((result) => (result ? result.config : {}));
  return configPromise;
};

const resolve = (config, key) => (config && config[key]) ? config[key] : defaultConfig[key];

// SVGO throws on invalid XML and rewrites XML that is not SVG, so check the root element first.
const isSvg = (contents) => {
  let hasSvgRoot = false;
  const detectSvgRoot = {
    name: 'detectSvgRoot',
    fn: (root) => {
      hasSvgRoot = root.children.some(
        (node) => node.type === 'element' && node.name.toLowerCase() === 'svg'
      );
    },
  };

  try {
    optimize(contents, { plugins: [detectSvgRoot] });
  } catch (error) {
    if (error.name === 'SvgoParserError') {
      return false;
    }
    throw error;
  }

  return hasSvgRoot;
};

const minifySvg = (input, options) => {
  const contents = input.toString();
  return isSvg(contents) ? optimize(contents, { multipass: true, ...options }).data : input;
};

export const minifyFile = async (filename) => {
  const config = await getCachedConfig();
  const ext = extname(filename).toLowerCase();
  const input = await readFile(filename);
  let output;

  // sharp removes the EXIF orientation tag, so autoOrient() must rotate the pixels to match it.
  if (ext === '.jpg' || ext === '.jpeg') {
    output = await sharp(input).autoOrient().jpeg(resolve(config, 'jpeg')).toBuffer();
  } else if (ext === '.png') {
    output = await sharp(input).autoOrient().png(resolve(config, 'png')).toBuffer();
  } else if (ext === '.gif') {
    output = await sharp(input, { animated: true }).gif(resolve(config, 'gif')).toBuffer();
  } else if (ext === '.svg') {
    output = minifySvg(input, resolve(config, 'svgo'));
  } else {
    output = input;
  }

  await writeFile(filename, output);
};
