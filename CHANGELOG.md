# Changelog

## [3.0.3](https://github.com/davidsneighbour/imagemin-lint-staged/compare/v3.0.2...v3.0.3) (2026-12-23)

### Bug Fixes

* keep animated gif frames and photo orientation ([d308ba3](https://github.com/davidsneighbour/imagemin-lint-staged/commit/d308ba3aa422a48859e098ee27a8dffb9c44d4d8))
* **security:** update vulnerable dependencies and use svgo directly ([5c59167](https://github.com/davidsneighbour/imagemin-lint-staged/commit/5c59167a9b98c06e5804e980519e227ab66e7d6d))

### Build

* **deps:** remove unused babel packages and update dev tools ([0f82cfd](https://github.com/davidsneighbour/imagemin-lint-staged/commit/0f82cfd6fb13e3b25269e8471274f1ad455f7aea))

### Documentation

* correct image options and document security overrides ([931676e](https://github.com/davidsneighbour/imagemin-lint-staged/commit/931676e5a07ccdcfc60fa3c7b97cb0cda279f14c))

## [3.0.2](https://github.com/davidsneighbour/imagemin-lint-staged/compare/v3.0.1...v3.0.2) (2026-08-08)

### Build

* **deps:** update dependencies ([56a6b9b](https://github.com/davidsneighbour/imagemin-lint-staged/commit/56a6b9b0ac3b25837bc88bc7fd327bda6bacebf8))
* **deps:** update dependencies ([bb329c2](https://github.com/davidsneighbour/imagemin-lint-staged/commit/bb329c2ba25d99c431e50c86dbb612fc6cbe41d0))

## [3.0.1](https://github.com/davidsneighbour/imagemin-lint-staged/compare/v3.0.0...v3.0.1) (2026-08-08)

### Bug Fixes

* **security:** bump release-it to fix vulnerable undici dependency ([221c655](https://github.com/davidsneighbour/imagemin-lint-staged/commit/221c6551e9bd751e608830d9f207a5c5a08fcde0))

## [3.0.0](https://github.com/davidsneighbour/imagemin-lint-staged/compare/v2.0.0...v3.0.0) (2026-06-29)

### ⚠ BREAKING CHANGES

* **security:** config keys for the image-type-specific sections change from
'gifsicle' / 'jpegtran' / 'optipng' to 'gif' / 'jpeg' / 'png', reflecting the
new sharp option names. JPEG optimisation is now lossy (quality 85 default,
configurable) rather than lossless jpegtran-style recompression; PNG and GIF
remain effectively lossless at high compression settings.

npm audit: 43 vulnerabilities → 0

Signed-off-by: Patrick Kollitsch <davidsneighbourdev+gh@gmail.com>

### Bug Fixes

* **security:** replace imagemin binary plugins with sharp, fix undici and js-yaml CVEs ([351e267](https://github.com/davidsneighbour/imagemin-lint-staged/commit/351e267b819c88d198eccdfe2c48955a387e1223))

## [2.0.0](https://github.com/davidsneighbour/imagemin-lint-staged/compare/v1.0.1...v2.0.0) (2026-05-24)

### Features

* optimise default image compression settings ([b124966](https://github.com/davidsneighbour/imagemin-lint-staged/commit/b1249664d48149008a00712b4afb7eeb1fd2e65f))
* support ESM cosmiconfig files ([34698af](https://github.com/davidsneighbour/imagemin-lint-staged/commit/34698af4ea97f1c6bed2da0f4d5cb5f895486d49))

### Documentation

* document configuration options ([e5c6379](https://github.com/davidsneighbour/imagemin-lint-staged/commit/e5c637963eedf12086679a7f6c57d295c1111358))
* document ESM configuration support ([1c0e6e7](https://github.com/davidsneighbour/imagemin-lint-staged/commit/1c0e6e790c528778d9efcbb4c43b327a9d20ca3c))
* explain lossless default configuration ([bbf3839](https://github.com/davidsneighbour/imagemin-lint-staged/commit/bbf3839603c8ce76bf36183b97c797447dc656c2))
* **fix:** condensing the config file names a little bit ([abebe41](https://github.com/davidsneighbour/imagemin-lint-staged/commit/abebe4100aafe84b78896879f6fbc52cced22ef4))

## [1.0.1](https://github.com/davidsneighbour/imagemin-lint-staged/compare/v1.0.0...v1.0.1) (2026-05-24)

### Build

* **fix:** re-add packages missing ([9a08e7b](https://github.com/davidsneighbour/imagemin-lint-staged/commit/9a08e7b04e4dfef8dead2bbad35a3b2ca6aa4f35))

### Chores

* cleanup, remove pnpm and travis setup ([b9c7f1e](https://github.com/davidsneighbour/imagemin-lint-staged/commit/b9c7f1e9f581bbe40e7dcd89157bde5213c8f4c1))
* **deps:** update dependencies ([99864da](https://github.com/davidsneighbour/imagemin-lint-staged/commit/99864dadd7688f2058f9302890b7d86e2259fd48))
* remove pnpm lock file ([95901ff](https://github.com/davidsneighbour/imagemin-lint-staged/commit/95901ff85ba75ee92eeb82ed88f0eb43bdb805ce))
* **revert:** remove pnpm lock file ([b3fc64f](https://github.com/davidsneighbour/imagemin-lint-staged/commit/b3fc64fcd6d7d06ff10ba0837be4713cce519dd6))
* update LICENSE and editorconfig ([7e50247](https://github.com/davidsneighbour/imagemin-lint-staged/commit/7e50247d507eb1e42441803d1f4d6a4fc749d4c7))

### CI

* **fix:** remove version from pnpm workflow ([c8a9146](https://github.com/davidsneighbour/imagemin-lint-staged/commit/c8a9146fb360e84eaa7dc376983fa8d90d8d3026))
* **fix:** update PR workflow and use current node versions ([402ed08](https://github.com/davidsneighbour/imagemin-lint-staged/commit/402ed0818748f894b1bdde750b5eecbcf1e62c39))
* migrate codeclimate to qlty ([72476a0](https://github.com/davidsneighbour/imagemin-lint-staged/commit/72476a00e39540fe1f9a79c8975d6036a6c8eaca))

### Tests

* update tests ([9d1232f](https://github.com/davidsneighbour/imagemin-lint-staged/commit/9d1232f11a3e7ed1332fc2a3c9600eb51d0cf6a2))

## [1.0.0](https://github.com/davidsneighbour/imagemin-lint-staged/compare/v0.6.2...v1.0.0) (2026-05-23)

### Build

* **fix:** allow manual publish of release ([afc884b](https://github.com/davidsneighbour/imagemin-lint-staged/commit/afc884b7b93566b81c3f1322b787b53e241b4620))
* **fix:** fixes as per package manager recommendation ([df7b881](https://github.com/davidsneighbour/imagemin-lint-staged/commit/df7b8812206cc13c5fc6c2cd7f5fd5a510a4976d))

## [0.6.2](https://github.com/davidsneighbour/imagemin-lint-staged/compare/v0.6.1...v0.6.2) (2026-05-23)

### Build

* **feat:** migrate to release-it workflow ([05cdf1e](https://github.com/davidsneighbour/imagemin-lint-staged/commit/05cdf1e31690eeec238c9f94307d4b4b9005f8b0))

### CI

* **feat:** add publishing workflow ([66acab8](https://github.com/davidsneighbour/imagemin-lint-staged/commit/66acab8bcfd004aebc94a03bae9e90ff4175353b))

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [0.6.1](https://github.com/davidsneighbour/imagemin-lint-staged/compare/v0.6.0...v0.6.1) (2026-05-23)


### Features

* move to module format ([0c7afb5](https://github.com/davidsneighbour/imagemin-lint-staged/commit/0c7afb51817e374e3a07db93a45692d21e4f7552))

## [0.6.0](https://github.com/davidsneighbour/imagemin-lint-staged/compare/v0.5.2...v0.6.0) (2024-01-22)

### 0.5.2 (2024-01-22)


### Features

* add configuration options and update packages ([47ceba5](https://github.com/davidsneighbour/imagemin-lint-staged/commit/47ceba5ac01caa3c2df7b9ceca18b12de23bdea8))
* **index.js:** add imagemin-lint-staged CLI ([341f094](https://github.com/davidsneighbour/imagemin-lint-staged/commit/341f094ad3fb75180c491e14744ec55e21f5e272))
* **index.js:** export minifyFile ([23b608f](https://github.com/davidsneighbour/imagemin-lint-staged/commit/23b608f4e5010a649403b3e6b16797565320bb53))
* **lib:** change to commonjs export ([11e3382](https://github.com/davidsneighbour/imagemin-lint-staged/commit/11e338264f3f39ecea60bf83b720c222903bacd1))
* **package.json:** add with dependencies ([42c4166](https://github.com/davidsneighbour/imagemin-lint-staged/commit/42c4166a601bf386e439270fb89984216ee66f27))
* **package.json:** remove `babel-multi-env` ([f427662](https://github.com/davidsneighbour/imagemin-lint-staged/commit/f4276624e8440ca21d63c78c42c6463bf36b3777))
* **package.json:** upgrade dependencies ([#14](https://github.com/davidsneighbour/imagemin-lint-staged/issues/14)) ([d80565a](https://github.com/davidsneighbour/imagemin-lint-staged/commit/d80565a15e5b747cf6e8c67152cb16830b8e4042))
* update packages and configuration options ([b518341](https://github.com/davidsneighbour/imagemin-lint-staged/commit/b518341e5717ff9650ed2a21c1c24cc54e96264a))


### Bug Fixes

* **index.js:** use separate CLI entry file ([3c5d7fc](https://github.com/davidsneighbour/imagemin-lint-staged/commit/3c5d7fc10e5e809b20aa00d8e63f842e7d620d96))
* **package.json:** update core dependencies ([#4](https://github.com/davidsneighbour/imagemin-lint-staged/issues/4)) ([c6a96f2](https://github.com/davidsneighbour/imagemin-lint-staged/commit/c6a96f2f41f422b2aea89018ba37d78f534a3db6))
* **package.json:** use separate CLI entry file ([a605c3f](https://github.com/davidsneighbour/imagemin-lint-staged/commit/a605c3fef679936f155994fb0de1647f81dc7f4f))

### [0.5.1](https://github.com/tomchentw/imagemin-lint-staged/compare/v0.5.0...v0.5.1) (2022-06-24)

## [0.5.0](https://github.com/tomchentw/imagemin-lint-staged/compare/v0.4.0...v0.5.0) (2022-06-24)


### Features

* **package.json:** upgrade dependencies ([#14](https://github.com/tomchentw/imagemin-lint-staged/issues/14)) ([d80565a](https://github.com/tomchentw/imagemin-lint-staged/commit/d80565a15e5b747cf6e8c67152cb16830b8e4042))

<a name="0.4.0"></a>
# [0.4.0](https://github.com/tomchentw/imagemin-lint-staged/compare/v0.3.1...v0.4.0) (2019-01-02)


### Features

* **lib:** change to commonjs export ([11e3382](https://github.com/tomchentw/imagemin-lint-staged/commit/11e3382))
* **package.json:** remove `babel-multi-env` ([f427662](https://github.com/tomchentw/imagemin-lint-staged/commit/f427662))



<a name="0.3.1"></a>
## [0.3.1](https://github.com/tomchentw/imagemin-lint-staged/compare/v0.3.0...v0.3.1) (2019-01-02)


### Bug Fixes

* **package.json:** update core dependencies ([#4](https://github.com/tomchentw/imagemin-lint-staged/issues/4)) ([c6a96f2](https://github.com/tomchentw/imagemin-lint-staged/commit/c6a96f2))



<a name="0.3.0"></a>
# [0.3.0](https://github.com/tomchentw/imagemin-lint-staged/compare/v0.2.1...v0.3.0) (2017-11-23)


### Features

* **index.js:** export minifyFile ([23b608f](https://github.com/tomchentw/imagemin-lint-staged/commit/23b608f))



<a name="0.2.1"></a>
## [0.2.1](https://github.com/tomchentw/imagemin-lint-staged/compare/v0.2.0...v0.2.1) (2017-11-14)


### Bug Fixes

* **index.js:** use separate CLI entry file ([3c5d7fc](https://github.com/tomchentw/imagemin-lint-staged/commit/3c5d7fc))
* **package.json:** use separate CLI entry file ([a605c3f](https://github.com/tomchentw/imagemin-lint-staged/commit/a605c3f))



<a name="0.2.0"></a>
# 0.2.0 (2017-11-14)


### Features

* **index.js:** add imagemin-lint-staged CLI ([341f094](https://github.com/tomchentw/imagemin-lint-staged/commit/341f094))
* **package.json:** add with dependencies ([42c4166](https://github.com/tomchentw/imagemin-lint-staged/commit/42c4166))
