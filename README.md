# imagemin-lint-staged

> imagemin CLI designed for lint-staged usage with sensible defaults

[![Version][npm-image]][npm-url] [![PR Workflow][github-workflows-pr-image]][github-workflows-pr-url]

This started as a fork of [tomchentw/imagemin-lint-staged](https://github.com/tomchentw/imagemin-lint-staged), but the original repository seems to be [unmaintained](https://github.com/tomchentw/imagemin-lint-staged/issues) and I wanted the error messages to disappear. So I took the liberty to update the dependencies and make it work again. If you are the original author and want to merge this back, please let me know.

## Installation

```sh
npm i --save-dev @davidsneighbour/imagemin-lint-staged
```

### Security overrides

`svgo` 4.1.0 depends on versions of `css-select`, `css-what`, and `domutils` that have known vulnerabilities, so `npm audit` reports them in your project. npm ignores the overrides of a dependency, so this package cannot fix this for you. Until a new `svgo` release fixes this, add these overrides to your own `package.json`:

```json
"overrides": {
  "css-select": "7.0.0",
  "css-what": "8.1.0"
}
```

Then run `npm install`. These versions need Node.js 20.19 or later.

## Usage

Use in conjunction with [lint-staged][lint-staged]. In your `package.json`

```json
"lint-staged": {
  "*.{png,jpeg,jpg,gif,svg}": ["imagemin-lint-staged"]
},
```

## Configuration

The package uses [cosmiconfig][cosmiconfig] with the module name `imagemin-lint-staged`. This means you can configure the image optimisation from a project-level configuration file instead of changing the package source.

Configuration is searched from the current working directory. For normal `lint-staged` usage this is usually the repository root, because `lint-staged` is run from there.

Supported configuration locations include:

* `package.json`, using the `imagemin-lint-staged` property
* `.imagemin-lint-stagedrc`
* `.imagemin-lint-stagedrc.{json,yaml,yml,js,ts,mjs,cjs}`
* `.config/imagemin-lint-stagedrc`
* `.config/imagemin-lint-stagedrc.{json,yaml,yml,js,ts,mjs,cjs}`
* `imagemin-lint-staged.config.{js,ts,mjs,cjs}`

The package uses cosmiconfig's asynchronous API, so ESM configuration files are supported. In ESM projects, prefer `imagemin-lint-staged.config.js` or `imagemin-lint-staged.config.mjs` with `export default`.

### Default configuration

The built-in defaults favour smaller files. They do not resize images, and they keep the SVG `viewBox`, IDs, and `<desc>` elements. PNG optimisation keeps the pixels of standard 8-bit sRGB files unchanged. JPEG optimisation is lossy, because each JPEG file is encoded again with quality 85. GIF files are also encoded again, which can change colours slightly.

```js
export default {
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
```

### Example using `package.json`

```json
{
  "imagemin-lint-staged": {
    "jpeg": {
      "progressive": true,
      "quality": 85
    },
    "png": {
      "compressionLevel": 9
    },
    "gif": {
      "effort": 10
    },
    "svgo": {
      "plugins": [
        {
          "name": "preset-default",
          "params": {
            "overrides": {
              "cleanupIds": false,
              "removeDesc": false
            }
          }
        }
      ]
    }
  }
}
```

### Example using `.imagemin-lint-stagedrc.json`

```json
{
  "png": {
    "compressionLevel": 9
  },
  "svgo": {
    "plugins": [
      {
        "name": "preset-default",
        "params": {
          "overrides": {
            "cleanupIds": false,
            "removeDesc": false
          }
        }
      }
    ]
  }
}
```

### Example using `imagemin-lint-staged.config.mjs`

```js
export default {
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
```

### Example using `imagemin-lint-staged.config.js` in an ESM project

When your project has `"type": "module"` in `package.json`, `.js` config files can use ESM syntax:

```js
export default {
  jpeg: {
    progressive: true,
    quality: 90,
  },
};
```

## Options

All options are optional. Each top-level key configures one image format.

| Option | Files | Library | Default |
| --- | --- | --- | --- |
| `jpeg` | `.jpg`, `.jpeg` | [`sharp`][sharp-jpeg] | `{ "progressive": true, "quality": 85 }` |
| `png` | `.png` | [`sharp`][sharp-png] | `{ "compressionLevel": 9 }` |
| `gif` | `.gif` | [`sharp`][sharp-gif] | `{ "effort": 10 }` |
| `svgo` | `.svg` | [`svgo`][svgo] | `preset-default` with `cleanupIds: false` and `removeDesc: false` |

The `jpeg`, `png`, and `gif` objects are passed directly to the sharp output method with the same name. The `svgo` object is passed directly to SVGO, with `multipass: true` unless you set `multipass` yourself.

The keys `gifsicle`, `jpegtran`, and `optipng` from earlier versions have no effect. Use `gif`, `jpeg`, and `png` instead. The options inside these objects are also different.

### Default option details

* `jpeg.progressive` is set to `true` so that browsers can show a preview while the file loads.
* `jpeg.quality` is set to `85`. This is lossy, and each new optimisation of the same file can reduce the quality again. Set a higher value if you need better quality.
* `png.compressionLevel` is set to `9`, the strongest zlib compression level. It is slower than lower levels, but it does not change the pixels.
* `gif.effort` is set to `10`, the highest value. It is slower than lower values, but usually gives smaller files.
* `viewBox` is kept because SVGO 4 does not include `removeViewBox` in `preset-default`. Do not add a `removeViewBox` override to `preset-default`, because SVGO then shows a warning.
* `svgo.cleanupIds` is disabled because renamed or minified IDs can cause collisions or broken references when SVGs are inlined, styled, scripted, or referenced externally.
* `svgo.removeDesc` is disabled so existing `<desc>` elements are preserved for accessibility and documentation context.

Important behaviour:

* If no configuration file is found, all defaults listed above are used.
* If a key is missing, that format uses the default listed above.
* If a key is present, its value replaces the default for that format. The configuration is not deep-merged.
* You cannot disable a format via configuration. To skip a format, remove its extension from the `lint-staged` pattern.
* Invalid options are not validated by this package. They are passed to sharp or SVGO.
* `.svg` files that are not valid XML, or that do not have an `<svg>` root element, are left unchanged.

For all available options, refer to the documentation linked in the table.

### Animation and metadata

* Animated GIF files keep all frames, frame delays, and the loop count.
* Metadata in JPEG, PNG, and GIF files is removed, for example EXIF data and colour profiles. The EXIF orientation of a photo is applied to the pixels first, so the photo is still shown the correct way up.

## Contributing

1. Fork it
2. Create your feature branch (`git checkout -b my-new-feature`)
3. Commit your changes (`git commit -am 'Add some feature'`)
4. Push to the branch (`git push origin my-new-feature`)
5. Create new Pull Request


[lint-staged]: https://github.com/okonet/lint-staged
[cosmiconfig]: https://github.com/cosmiconfig/cosmiconfig
[sharp-gif]: https://sharp.pixelplumbing.com/api-output/#gif
[sharp-jpeg]: https://sharp.pixelplumbing.com/api-output/#jpeg
[sharp-png]: https://sharp.pixelplumbing.com/api-output/#png
[svgo]: https://github.com/svg/svgo
[npm-image]: https://img.shields.io/npm/v/imagemin-lint-staged.svg?style=flat-square
[npm-url]: https://www.npmjs.org/package/imagemin-lint-staged

[github-workflows-pr-image]: https://github.com/davidsneighbour/imagemin-lint-staged/actions/workflows/pr.yml/badge.svg
[github-workflows-pr-url]: https://github.com/davidsneighbour/imagemin-lint-staged/actions/workflows/pr.yml
