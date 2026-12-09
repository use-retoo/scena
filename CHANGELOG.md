# Changelog

# [0.6.0](https://github.com/use-retoo/scena/compare/v0.5.0...v0.6.0) (2026-12-09)

### Bug Fixes

* **build:** guard Svelte init_operations for SSR imports ([5238ac9](https://github.com/use-retoo/scena/commit/5238ac9741831f83a8372f3c9b2c2a94c8c31fa3))

### Features

* **custom-element:** make element registration and lookup SSR-safe ([95cadec](https://github.com/use-retoo/scena/commit/95cadec22ff2e639774ea6fda589f5da79a64d94))

# [0.5.0](https://github.com/use-retoo/scena/compare/v0.4.1...v0.5.0) (2026-12-09)

### Bug Fixes

* **playground:** pass explicit svelte config file in dev ([c514c14](https://github.com/use-retoo/scena/commit/c514c14c0c2bab62a9494536488d214c0fc0b1eb))
* **video:** gate ready reveal on first frame, fix rAF, smooth controls ([343a757](https://github.com/use-retoo/scena/commit/343a75766a029a1966da659bd1f4226f95364f17))

### Features

* **motion:** support prefers-reduced-motion and animation CSS tokens ([77c248b](https://github.com/use-retoo/scena/commit/77c248b6bd235b628ec28493bf5b5fbc0a25ba3e))

## [0.4.1](https://github.com/use-retoo/scena/compare/v0.4.0...v0.4.1) (2026-06-22)

# [0.4.0](https://github.com/use-retoo/scena/compare/v0.3.0...v0.4.0) (2026-06-09)


### Features

* **app:** add modules ([af6cc44](https://github.com/use-retoo/scena/commit/af6cc44e23f8e71392b20e46d77832ad33c9f5bf))

# [0.3.0](https://github.com/use-retoo/scena/compare/v0.2.0...v0.3.0) (2026-06-09)


### Features

* focus management for preview mode ([1db6498](https://github.com/use-retoo/scena/commit/1db649888c0d904a6939ed693e3e778675329fbd))

# [0.2.0](https://github.com/use-retoo/scena/compare/v0.1.1...v0.2.0) (2026-05-29)


### Features

* add ScenaError, assertBrowser and fix SSR-unsafe mount target ([2ffb359](https://github.com/use-retoo/scena/commit/2ffb3596f28d4e58e1268fb90b19406896357601))
* **event:** add once() method to ScenaEventEmitter ([e4b920d](https://github.com/use-retoo/scena/commit/e4b920dfb293ef53b46f70d19ba60177c128c728))

## [0.1.1](https://github.com/use-retoo/scena/compare/v0.1.0...v0.1.1) (2026-05-24)


### Bug Fixes

* **styles:** propagate pointer-events: none to children in --hidden modifier ([89698a5](https://github.com/use-retoo/scena/commit/89698a565696b86d2bdbed0154517aa7efa89e67))

## [0.1.0](https://github.com/use-retoo/scena/compare/v0.0.2...v0.1.0) (2026-05-19)

### Features

- add `customHtml` prop to all interactive widgets for raw HTML overrides ([960fcf1](https://github.com/use-retoo/scena/commit/960fcf1))
- add `--rs-font-family` CSS variable to `.rs` ([be4904b](https://github.com/use-retoo/scena/commit/be4904b))

### Bug Fixes

- fix scale transform CSS variable references in controls and volume SCSS ([e16fd91](https://github.com/use-retoo/scena/commit/e16fd91))

## [0.0.2](https://github.com/use-retoo/scena/compare/v0.0.1...v0.0.2) (2026-05-05)

## 0.0.1 (2026-05-01)
