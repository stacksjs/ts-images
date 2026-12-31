# Changelog

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.3.0...v0.3.1)

## 🐛 Bug Fixes

- **codecs**: enforce pre-decode maxPixels and UTF-8 SVG end scan ([5d93850](https://github.com/stacksjs/ts-images/commit/5d93850)) _(by Chris Breuer <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.3.1 ([a734214](https://github.com/stacksjs/ts-images/commit/a734214)) _(by Chris Breuer <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris Breuer <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.41...v0.3.0)

## ✨ Features

- **transform-url**: add pure-TS URL transform pipeline and histogram ([6d2f262](https://github.com/stacksjs/ts-images/commit/6d2f262)) _(by Chris <chris@stacksjs.com>)_

## 🔧 Chores

- release v0.3.0 ([ab69f85](https://github.com/stacksjs/ts-images/commit/ab69f85)) _(by Chris <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.40...v0.2.41)

## ✨ Features

- **text**: draw a text's closing phrase in an accent colour ([2e1c08b](https://github.com/stacksjs/ts-images/commit/2e1c08b)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.41 ([ffa740e](https://github.com/stacksjs/ts-images/commit/ffa740e)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.39...v0.2.40)

## ✨ Features

- **favicon**: support SVG inputs via @stacksjs/ts-svg ([75d1140](https://github.com/stacksjs/ts-images/commit/75d1140)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#1960](https://github.com/stacksjs/ts-images/issues/1960))

## 💚 Continuous Integration

- **release**: publish ts-images independently of bun-plugin-imgx OIDC ([c4e0885](https://github.com/stacksjs/ts-images/commit/c4e0885)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.40 ([68ef74f](https://github.com/stacksjs/ts-images/commit/68ef74f)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.38...v0.2.39)

## ✨ Features

- **ts-images**: export codecs and resize subpaths ([a248a26](https://github.com/stacksjs/ts-images/commit/a248a26)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.39 ([b82c774](https://github.com/stacksjs/ts-images/commit/b82c774)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.37...v0.2.38)

## ✨ Features

- **codecs**: detect trailing data, polyglots, and pre-decode scans ([a3abeeb](https://github.com/stacksjs/ts-images/commit/a3abeeb)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#1955](https://github.com/stacksjs/ts-images/issues/1955))

## 🔧 Chores

- release v0.2.38 ([3d0ef8a](https://github.com/stacksjs/ts-images/commit/3d0ef8a)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.36...v0.2.37)

## ✨ Features

- standalone splathash bundle and image sanitize helpers ([205ead1](https://github.com/stacksjs/ts-images/commit/205ead1)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.37 ([7ad00fd](https://github.com/stacksjs/ts-images/commit/7ad00fd)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.35...v0.2.36)

## 🐛 Bug Fixes

- **deps**: bump @stacksjs/ts-heic to ^0.0.3 and ts-gif to ^0.1.7 ([ae08902](https://github.com/stacksjs/ts-images/commit/ae08902)) _(by Chris Breuer <chris@stacksjs.com>)_ ([#3383](https://github.com/stacksjs/ts-images/issues/3383))
- **deps**: bump @stacksjs/ts-heic to ^0.0.3, ts-gif to ^0.1.7, and make git hooks opt-in ([8d282ae](https://github.com/stacksjs/ts-images/commit/8d282ae)) _(by Chris Breuer <chris@stacksjs.com>)_ ([#3383](https://github.com/stacksjs/ts-images/issues/3383))
- keep portrait image fallbacks beyond the AVIF encoder limit ([dccb1f5](https://github.com/stacksjs/ts-images/commit/dccb1f5)) _(by Chris <chris@stacksjs.com>)_

## 💚 Continuous Integration

- name the Pantry publish token PANTRY_TOKEN ([f27642f](https://github.com/stacksjs/ts-images/commit/f27642f)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.36 ([52f80f3](https://github.com/stacksjs/ts-images/commit/52f80f3)) _(by Chris Breuer <chris@stacksjs.com>)_

## Contributors

- _Chris <chris@stacksjs.com>_
- _Chris Breuer <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.33...v0.2.34)

## 🐛 Bug Fixes

- export opaque App Store screenshots without alpha channels ([71051e6](https://github.com/stacksjs/ts-images/commit/71051e6)) _(by Chris Breuer <chris@stacksjs.com>)_
- **ci**: build package artifacts before commit publication ([22073a9](https://github.com/stacksjs/ts-images/commit/22073a9)) _(by Chris <chrisbreuer93@gmail.com>)_
- **svg**: pin validated declaration parser artifact ([ad0fbd0](https://github.com/stacksjs/ts-images/commit/ad0fbd0)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Chris Breuer <chris@stacksjs.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.32...v0.2.33)

## ✨ Features

- **splash**: launch screens for iOS and Android from one logo ([fd13094](https://github.com/stacksjs/ts-images/commit/fd13094)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.33 ([7430a42](https://github.com/stacksjs/ts-images/commit/7430a42)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.31...v0.2.32)

## 🐛 Bug Fixes

- bundle the WebP decoder that preserves odd-height photos ([77affde](https://github.com/stacksjs/ts-images/commit/77affde)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.32 ([d5f5bed](https://github.com/stacksjs/ts-images/commit/d5f5bed)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.30...v0.2.31)

## ✨ Features

- **app-icon**: Android icons, opaque backgrounds, in-memory sets ([4f7b887](https://github.com/stacksjs/ts-images/commit/4f7b887)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.31 ([ff5ea76](https://github.com/stacksjs/ts-images/commit/ff5ea76)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.29...v0.2.30)

## 🐛 Bug Fixes

- **og**: a card's eyebrow keeps to the copy's column ([c5ee5c9](https://github.com/stacksjs/ts-images/commit/c5ee5c9)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.30 ([481e858](https://github.com/stacksjs/ts-images/commit/481e858)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.28...v0.2.29)

## ✨ Features

- **activity-card**: indoor runs show their splits and own metrics ([cef78d7](https://github.com/stacksjs/ts-images/commit/cef78d7)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.29 ([30ba660](https://github.com/stacksjs/ts-images/commit/30ba660)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.27...v0.2.28)

## ✨ Features

- **activity-card**: the map credit sits on a pill, in a reserved corner ([b2a5e31](https://github.com/stacksjs/ts-images/commit/b2a5e31)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.28 ([8574195](https://github.com/stacksjs/ts-images/commit/8574195)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.26...v0.2.27)

## ✨ Features

- **activity-card**: a vector basemap, drawn from the map's own style ([0f81414](https://github.com/stacksjs/ts-images/commit/0f81414)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.27 ([363c12c](https://github.com/stacksjs/ts-images/commit/363c12c)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.25...v0.2.26)

## ✨ Features

- **activity-card**: draw the route on a real map ([d8eded9](https://github.com/stacksjs/ts-images/commit/d8eded9)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.26 ([4e09e94](https://github.com/stacksjs/ts-images/commit/4e09e94)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.24...v0.2.25)

## ✨ Features

- **codecs**: decode HEIC through @stacksjs/ts-heic ([26f24e2](https://github.com/stacksjs/ts-images/commit/26f24e2)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.25 ([dbed668](https://github.com/stacksjs/ts-images/commit/dbed668)) _(by Chris <chrisbreuer93@gmail.com>)_
- lock @stacksjs/ts-heic 0.0.2 ([5cdadb1](https://github.com/stacksjs/ts-images/commit/5cdadb1)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.23...v0.2.24)

## 🐛 Bug Fixes

- **codecs**: tell HEIC from AVIF by the ftyp compatible brands ([39b2ee9](https://github.com/stacksjs/ts-images/commit/39b2ee9)) _(by Chris <chrisbreuer93@gmail.com>)_
- **codecs**: import each codec by a literal specifier ([de3075a](https://github.com/stacksjs/ts-images/commit/de3075a)) _(by Chris <chrisbreuer93@gmail.com>)_

## 💚 Continuous Integration

- build before the unit tests, which import the published subpaths ([3380ea5](https://github.com/stacksjs/ts-images/commit/3380ea5)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.24 ([188ad77](https://github.com/stacksjs/ts-images/commit/188ad77)) _(by Chris <chrisbreuer93@gmail.com>)_
- run bun-git-hooks and @stacksjs/logsmith, not the unrelated npm 'git-hooks' and 'logsmith' ([ee6f5e1](https://github.com/stacksjs/ts-images/commit/ee6f5e1)) _(by Chris <chrisbreuer93@gmail.com>)_
- release through @stacksjs/bumpx, not the unrelated npm 'bumpx' ([cbbe9a5](https://github.com/stacksjs/ts-images/commit/cbbe9a5)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.22...v0.2.23)

## 🐛 Bug Fixes

- **favicon**: fill the box, and stop promising a maskable icon ([8291178](https://github.com/stacksjs/ts-images/commit/8291178)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.23 ([3f29bc0](https://github.com/stacksjs/ts-images/commit/3f29bc0)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.21...v0.2.22)

## 🐛 Bug Fixes

- **deps**: require @stacksjs/ts-webp 0.1.6, the first that encodes alpha ([2a9d972](https://github.com/stacksjs/ts-images/commit/2a9d972)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.22 ([73ab794](https://github.com/stacksjs/ts-images/commit/73ab794)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.20...v0.2.21)

## ✨ Features

- **og**: let a card set its eyebrow and subtitle sizes ([5853e5d](https://github.com/stacksjs/ts-images/commit/5853e5d)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **release**: point the release script at @stacksjs/bumpx ([27db55e](https://github.com/stacksjs/ts-images/commit/27db55e)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.21 ([79b566b](https://github.com/stacksjs/ts-images/commit/79b566b)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.19...v0.2.20)

## ✨ Features

- **activity-card**: draw the loop mark, and take a caller's own logo ([25ef49f](https://github.com/stacksjs/ts-images/commit/25ef49f)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.20 ([05438ac](https://github.com/stacksjs/ts-images/commit/05438ac)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.18...v0.2.19)

## 🐛 Bug Fixes

- **delivery**: yield the event loop between images ([2dd7ce1](https://github.com/stacksjs/ts-images/commit/2dd7ce1)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.19 ([359256c](https://github.com/stacksjs/ts-images/commit/359256c)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.17...v0.2.18)

## 🐛 Bug Fixes

- **delivery**: keep the output directory out of variant names ([05a87f3](https://github.com/stacksjs/ts-images/commit/05a87f3)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.18 ([f71bd5a](https://github.com/stacksjs/ts-images/commit/f71bd5a)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.16...v0.2.17)

## 🐛 Bug Fixes

- **package**: export image delivery API ([54c83e5](https://github.com/stacksjs/ts-images/commit/54c83e5)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.17 ([79637c8](https://github.com/stacksjs/ts-images/commit/79637c8)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.15...v0.2.16)

## 🐛 Bug Fixes

- **delivery**: handle PNG alpha for AVIF ([a8df31a](https://github.com/stacksjs/ts-images/commit/a8df31a)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.16 ([0de83cf](https://github.com/stacksjs/ts-images/commit/0de83cf)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.14...v0.2.15)

## ✨ Features

- **delivery**: add build-time image catalogs ([f95a0b2](https://github.com/stacksjs/ts-images/commit/f95a0b2)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.15 ([9d4bc70](https://github.com/stacksjs/ts-images/commit/9d4bc70)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.13...v0.2.14)

## ✨ Features

- **splathash**: its own entry point, and a decoder that refuses junk ([46827e6](https://github.com/stacksjs/ts-images/commit/46827e6)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.14 ([8793095](https://github.com/stacksjs/ts-images/commit/8793095)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.12...v0.2.13)

## 🐛 Bug Fixes

- **docs**: use the config keys bunpress actually has ([2c401e9](https://github.com/stacksjs/ts-images/commit/2c401e9)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.13 ([0a9bc9b](https://github.com/stacksjs/ts-images/commit/0a9bc9b)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.11...v0.2.12)

## ✨ Features

- **og**: hand back a card's bytes, not just a file path ([44e35f4](https://github.com/stacksjs/ts-images/commit/44e35f4)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🔧 Chores

- release v0.2.12 ([fd1c405](https://github.com/stacksjs/ts-images/commit/fd1c405)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: refresh better-dx, drop the baseUrl TypeScript 7 removed ([e6c16ae](https://github.com/stacksjs/ts-images/commit/e6c16ae)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.10...v0.2.11)

## 🚀 Features

- **font**: report variable fonts rather than drawing the wrong weight ([b5d01bc](https://github.com/stacksjs/ts-images/commit/b5d01bc)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **og**: wrap the subtitle, and mark copy that had to be cut ([d0afdcc](https://github.com/stacksjs/ts-images/commit/d0afdcc)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.11 ([d97bccc](https://github.com/stacksjs/ts-images/commit/d97bccc)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.9...v0.2.10)

## 🐛 Bug Fixes

- restore browser-safe webp and cli resizing ([f2810e6](https://github.com/stacksjs/ts-images/commit/f2810e6)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.10 ([0bc0301](https://github.com/stacksjs/ts-images/commit/0bc0301)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.8...v0.2.9)

## 🚀 Features

- add route-aware activity share cards ([2f9e69a](https://github.com/stacksjs/ts-images/commit/2f9e69a)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.9 ([5f34d9d](https://github.com/stacksjs/ts-images/commit/5f34d9d)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update shivammathur/setup-php action to v2.37.1 [security] (#1950) ([6cd6800](https://github.com/stacksjs/ts-images/commit/6cd6800)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#1950](https://github.com/stacksjs/ts-images/issues/1950), [#1950](https://github.com/stacksjs/ts-images/issues/1950))

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.7...v0.2.8)

## 🐛 Bug Fixes

- **og**: let the brand row hold a wordmark, not just an icon ([3fded68](https://github.com/stacksjs/ts-images/commit/3fded68)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📚 Documentation

- **og**: repeated og:image is a gallery, not a fallback list ([907e85d](https://github.com/stacksjs/ts-images/commit/907e85d)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.8 ([d2d6484](https://github.com/stacksjs/ts-images/commit/d2d6484)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.6...v0.2.7)

## 🐛 Bug Fixes

- **og**: size the shot off its height, not a fixed column ([e0eccf3](https://github.com/stacksjs/ts-images/commit/e0eccf3)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.7 ([8df7e8d](https://github.com/stacksjs/ts-images/commit/8df7e8d)) _(by Chris <chrisbreuer93@gmail.com>)_
- rename docs config ([de24cca](https://github.com/stacksjs/ts-images/commit/de24cca)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.5...v0.2.6)

## 🚀 Features

- **og**: add card presets and product shots ([f5204f8](https://github.com/stacksjs/ts-images/commit/f5204f8)) _(by Chris <chrisbreuer93@gmail.com>)_
- **app-store**: compose multi-slide store screenshots ([3a5e48a](https://github.com/stacksjs/ts-images/commit/3a5e48a)) _(by Chris <chrisbreuer93@gmail.com>)_
- **paint**: add gradient, image and shadow primitives ([cf95b3f](https://github.com/stacksjs/ts-images/commit/cf95b3f)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.6 ([9f3b86a](https://github.com/stacksjs/ts-images/commit/9f3b86a)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.4...v0.2.5)

## 🚀 Features

- **og**: let a caller draw its own logo mark ([b140e6f](https://github.com/stacksjs/ts-images/commit/b140e6f)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.5 ([85712d4](https://github.com/stacksjs/ts-images/commit/85712d4)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.3...v0.2.4)

## 🚀 Features

- **og**: draw the brand mark on a solid plate ([24af5ae](https://github.com/stacksjs/ts-images/commit/24af5ae)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.4 ([906d419](https://github.com/stacksjs/ts-images/commit/906d419)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.2...v0.2.3)

## 🚀 Features

- **text**: draw text onto images ([57e9974](https://github.com/stacksjs/ts-images/commit/57e9974)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.3 ([e8781db](https://github.com/stacksjs/ts-images/commit/e8781db)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.1...v0.2.2)

## 🚀 Features

- **og**: let social cards choose their format and networks ([fab1faa](https://github.com/stacksjs/ts-images/commit/fab1faa)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📚 Documentation

- link the community as stacksjs.com/discord ([b441908](https://github.com/stacksjs/ts-images/commit/b441908)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.2 ([35d4eb5](https://github.com/stacksjs/ts-images/commit/35d4eb5)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.2.0...v0.2.1)

## 🤖 Continuous Integration

- build image packages before publish ([20f2a78](https://github.com/stacksjs/ts-images/commit/20f2a78)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.1 ([6f6cecf](https://github.com/stacksjs/ts-images/commit/6f6cecf)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.1.11...v0.2.0)

## 🚀 Features

- add pluggable image delivery presets ([3ae5586](https://github.com/stacksjs/ts-images/commit/3ae5586)) _(by Chris <chrisbreuer93@gmail.com>)_
- add responsive image delivery manifests ([e3ef415](https://github.com/stacksjs/ts-images/commit/e3ef415)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📦 Build System

- refresh imgx binary ([4ce5906](https://github.com/stacksjs/ts-images/commit/4ce5906)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🧹 Chores

- release v0.2.0 ([6f8ff1c](https://github.com/stacksjs/ts-images/commit/6f8ff1c)) _(by Chris <chrisbreuer93@gmail.com>)_
- add minor release command ([9e39ae1](https://github.com/stacksjs/ts-images/commit/9e39ae1)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.1.10...v0.1.11)

## 🐛 Bug Fixes

- **pkg**: drop sideEffects:false, it broke the published bundle ([a2d8908](https://github.com/stacksjs/ts-images/commit/a2d8908)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.1.11 ([80b4d1f](https://github.com/stacksjs/ts-images/commit/80b4d1f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: declare bun ^1.3.14 in deps.yaml ([630585b](https://github.com/stacksjs/ts-images/commit/630585b)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.1.9...v0.1.10)

## 🧹 Chores

- release v0.1.10 ([6dff002](https://github.com/stacksjs/ts-images/commit/6dff002)) _(by Chris <chrisbreuer93@gmail.com>)_
- **pkg**: publint clean — sideEffects:false + executable bin shebang ([fba4aba](https://github.com/stacksjs/ts-images/commit/fba4aba)) _(by Chris <chrisbreuer93@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.1.8...v0.1.9)

## 🚀 Features

- SplatHash placeholders + responsive picture-set tooling ([51dd8cd](https://github.com/stacksjs/ts-images/commit/51dd8cd)) _(by Chris <chrisbreuer93@gmail.com>)_
- **core**: auto-apply exif orientation on jpeg decode ([6eaa718](https://github.com/stacksjs/ts-images/commit/6eaa718)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **scripts**: stop double-generating CHANGELOG on release ([741c33b](https://github.com/stacksjs/ts-images/commit/741c33b)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.1.9 ([c230595](https://github.com/stacksjs/ts-images/commit/c230595)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.37 ([7462168](https://github.com/stacksjs/ts-images/commit/7462168)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.35 ([cf6ec03](https://github.com/stacksjs/ts-images/commit/cf6ec03)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.33 ([7db0175](https://github.com/stacksjs/ts-images/commit/7db0175)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up @stacksjs/logsmith 0.2.3 ([c5e302d](https://github.com/stacksjs/ts-images/commit/c5e302d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up buddy-bot 0.9.20 ([bc5f97e](https://github.com/stacksjs/ts-images/commit/bc5f97e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: bump better-dx to ^0.2.15 ([2fa1cf9](https://github.com/stacksjs/ts-images/commit/2fa1cf9)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.1.7...HEAD)

## 🚀 Features

- **favicons**: real ICO + apple-touch + manifest, codecs re-export ([c47377b](https://github.com/stacksjs/ts-images/commit/c47377b)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🐛 Bug Fixes

- **release**: normalize changelog headings ([8bff14c](https://github.com/stacksjs/ts-images/commit/8bff14c)) _(by Chris <chrisbreuer93@gmail.com>)_
- **types**: emit valid image color declarations ([d2891f8](https://github.com/stacksjs/ts-images/commit/d2891f8)) _(by Chris <chrisbreuer93@gmail.com>)_
- **changelog**: demote h3 sections to h2 ([562da06](https://github.com/stacksjs/ts-images/commit/562da06)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🧹 Chores

- **ci**: bump actions/checkout to v6, actions/cache to v5 ([cd86185](https://github.com/stacksjs/ts-images/commit/cd86185)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.1.6...v0.1.7)

## 🐛 Bug Fixes

- restore tests with sharp-free rewrite + fix imgx→ts-images rename ([8c6b50d](https://github.com/stacksjs/ts-images/commit/8c6b50d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- typecheck + lint clean (no cac, no sharp) ([7326372](https://github.com/stacksjs/ts-images/commit/7326372)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- add setup-bun to publish-commit job ([a2dc0b3](https://github.com/stacksjs/ts-images/commit/a2dc0b3)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- normalize actions/checkout version tags ([c15c114](https://github.com/stacksjs/ts-images/commit/c15c114)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use pantry install in publish-commit job ([cc41964](https://github.com/stacksjs/ts-images/commit/cc41964)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- chain pantry publish:commit calls for single-arg CLI ([83dd6b2](https://github.com/stacksjs/ts-images/commit/83dd6b2)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- resolve typecheck errors ([78d832f](https://github.com/stacksjs/ts-images/commit/78d832f)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🤖 Continuous Integration

- drop redundant setup-bun (pantry installs bun via deps.yaml) ([80ff965](https://github.com/stacksjs/ts-images/commit/80ff965)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.1.7 ([28ec1fe](https://github.com/stacksjs/ts-images/commit/28ec1fe)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update package.json URLs from stacksjs/imgx to stacksjs/ts-images ([278f3dd](https://github.com/stacksjs/ts-images/commit/278f3dd)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- minor updates ([918ac9d](https://github.com/stacksjs/ts-images/commit/918ac9d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([ddfaaf5](https://github.com/stacksjs/ts-images/commit/ddfaaf5)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([2086ffe](https://github.com/stacksjs/ts-images/commit/2086ffe)) _(by Chris <chrisbreuer93@gmail.com>)_
- fix CI errors ([a032bef](https://github.com/stacksjs/ts-images/commit/a032bef)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fresh install to pick up dtsx 0.9.14 and bunfig 0.15.9 ([4506769](https://github.com/stacksjs/ts-images/commit/4506769)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fresh install to pick up pickier 0.1.21 ([20d90f6](https://github.com/stacksjs/ts-images/commit/20d90f6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fix lint errors ([a294b96](https://github.com/stacksjs/ts-images/commit/a294b96)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- auto-fix lint errors ([9ca5828](https://github.com/stacksjs/ts-images/commit/9ca5828)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- include md in pickier lint extensions ([34a29ec](https://github.com/stacksjs/ts-images/commit/34a29ec)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update vscode config ([01d647f](https://github.com/stacksjs/ts-images/commit/01d647f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update dependencies ([acb0e7a](https://github.com/stacksjs/ts-images/commit/acb0e7a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- repo cleanup and modernization ([61eefbd](https://github.com/stacksjs/ts-images/commit/61eefbd)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove .zed and .cursor folders ([faf2984](https://github.com/stacksjs/ts-images/commit/faf2984)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove redundant docs/.vitepress ([aecf191](https://github.com/stacksjs/ts-images/commit/aecf191)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use Pantry action for publish-commit and add job dependencies ([e1be7ba](https://github.com/stacksjs/ts-images/commit/e1be7ba)) _(by Chris <chrisbreuer93@gmail.com>)_
- update better-dx to ^0.2.7 ([7532937](https://github.com/stacksjs/ts-images/commit/7532937)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- enrich CLAUDE.md with detailed project context from README ([00ee475](https://github.com/stacksjs/ts-images/commit/00ee475)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- replace cac with @stacksjs/clapp and update CLAUDE.md ([df03c76](https://github.com/stacksjs/ts-images/commit/df03c76)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- add proper claude code guidelines ([65f006a](https://github.com/stacksjs/ts-images/commit/65f006a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use pantry monorepo action instead of pantry-setup ([c02da00](https://github.com/stacksjs/ts-images/commit/c02da00)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([9d14679](https://github.com/stacksjs/ts-images/commit/9d14679)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([f6d3bde](https://github.com/stacksjs/ts-images/commit/f6d3bde)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([bb0c859](https://github.com/stacksjs/ts-images/commit/bb0c859)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([a937c15](https://github.com/stacksjs/ts-images/commit/a937c15)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([ebd4be7](https://github.com/stacksjs/ts-images/commit/ebd4be7)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fb77acc](https://github.com/stacksjs/ts-images/commit/fb77acc)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([5a5e793](https://github.com/stacksjs/ts-images/commit/5a5e793)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([6cf3222](https://github.com/stacksjs/ts-images/commit/6cf3222)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b806f9d](https://github.com/stacksjs/ts-images/commit/b806f9d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1056aff](https://github.com/stacksjs/ts-images/commit/1056aff)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update dependency actions/cache to v5.0.2 (#207) ([d8d92f5](https://github.com/stacksjs/ts-images/commit/d8d92f5)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#207](https://github.com/stacksjs/ts-images/issues/207), [#207](https://github.com/stacksjs/ts-images/issues/207))
- wip ([9e1e405](https://github.com/stacksjs/ts-images/commit/9e1e405)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([93b3932](https://github.com/stacksjs/ts-images/commit/93b3932)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([bb87dd8](https://github.com/stacksjs/ts-images/commit/bb87dd8)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([701ac98](https://github.com/stacksjs/ts-images/commit/701ac98)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0d7548e](https://github.com/stacksjs/ts-images/commit/0d7548e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([6d69546](https://github.com/stacksjs/ts-images/commit/6d69546)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0b1b1f5](https://github.com/stacksjs/ts-images/commit/0b1b1f5)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1034f2f](https://github.com/stacksjs/ts-images/commit/1034f2f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([8444315](https://github.com/stacksjs/ts-images/commit/8444315)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([2db44c4](https://github.com/stacksjs/ts-images/commit/2db44c4)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([c7696c4](https://github.com/stacksjs/ts-images/commit/c7696c4)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([96d9aa6](https://github.com/stacksjs/ts-images/commit/96d9aa6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0749673](https://github.com/stacksjs/ts-images/commit/0749673)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([823c44a](https://github.com/stacksjs/ts-images/commit/823c44a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([da2b4aa](https://github.com/stacksjs/ts-images/commit/da2b4aa)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([2498ac3](https://github.com/stacksjs/ts-images/commit/2498ac3)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([a8c407b](https://github.com/stacksjs/ts-images/commit/a8c407b)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([e107d5e](https://github.com/stacksjs/ts-images/commit/e107d5e)) _(by Chris <chrisbreuer93@gmail.com>)_
- update cover & og-image ([9274f61](https://github.com/stacksjs/ts-images/commit/9274f61)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- add clarity and improve logging ([6016922](https://github.com/stacksjs/ts-images/commit/6016922)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- **deps**: update dependency bunfig to ^0.15.0 (#21) ([a145e2a](https://github.com/stacksjs/ts-images/commit/a145e2a)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#21](https://github.com/stacksjs/ts-images/issues/21), [#21](https://github.com/stacksjs/ts-images/issues/21))
- **deps**: update actions/checkout action to v5 ([c328df5](https://github.com/stacksjs/ts-images/commit/c328df5)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_
- **deps**: update dependency buddy-bot to 0.9.7 (updated) ([69d77e8](https://github.com/stacksjs/ts-images/commit/69d77e8)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency svgo to v4 ([e4c754d](https://github.com/stacksjs/ts-images/commit/e4c754d)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_
- **deps**: update all non-major dependencies (updated) ([573f076](https://github.com/stacksjs/ts-images/commit/573f076)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([cdf9260](https://github.com/stacksjs/ts-images/commit/cdf9260)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency actions/checkout to v5.0.0 (updated) ([d31c62e](https://github.com/stacksjs/ts-images/commit/d31c62e)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([556dcbd](https://github.com/stacksjs/ts-images/commit/556dcbd)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([9488c6b](https://github.com/stacksjs/ts-images/commit/9488c6b)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([c9557bf](https://github.com/stacksjs/ts-images/commit/c9557bf)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([cf7895d](https://github.com/stacksjs/ts-images/commit/cf7895d)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([ad52a61](https://github.com/stacksjs/ts-images/commit/ad52a61)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency buddy-bot to 0.9.7 (updated) ([e599b8d](https://github.com/stacksjs/ts-images/commit/e599b8d)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([725a201](https://github.com/stacksjs/ts-images/commit/725a201)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([694fca3](https://github.com/stacksjs/ts-images/commit/694fca3)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([9db173f](https://github.com/stacksjs/ts-images/commit/9db173f)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency buddy-bot to 0.9.5 (updated) ([c89d3ba](https://github.com/stacksjs/ts-images/commit/c89d3ba)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([19c1c89](https://github.com/stacksjs/ts-images/commit/19c1c89)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([a3ed368](https://github.com/stacksjs/ts-images/commit/a3ed368)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies ([137da85](https://github.com/stacksjs/ts-images/commit/137da85)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency buddy-bot to 0.9.4 ([e89c58d](https://github.com/stacksjs/ts-images/commit/e89c58d)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency actions/checkout to v5.0.0 ([d2f463a](https://github.com/stacksjs/ts-images/commit/d2f463a)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- update tooling ([2823950](https://github.com/stacksjs/ts-images/commit/2823950)) _(by Adelino Ngomacha <adelinob335@gmail.com>)_
- add bun-git-hooks with gitlint ([af2b139](https://github.com/stacksjs/ts-images/commit/af2b139)) _(by cab-mikee <mike.cabz32@gmail.com>)_

## 📄 Miscellaneous

- Merge pull request #20 from stacksjs/buddy-bot/update-non-major-updates-1759140383563 ([624bdd9](https://github.com/stacksjs/ts-images/commit/624bdd9)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#20](https://github.com/stacksjs/ts-images/issues/20), [#20](https://github.com/stacksjs/ts-images/issues/20))
- Merge pull request #11 from stacksjs/renovate/actions-checkout-5.x ([8eb435f](https://github.com/stacksjs/ts-images/commit/8eb435f)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_ ([#11](https://github.com/stacksjs/ts-images/issues/11), [#11](https://github.com/stacksjs/ts-images/issues/11))
- Merge pull request #10 from stacksjs/renovate/svgo-4.x ([0ff0f91](https://github.com/stacksjs/ts-images/commit/0ff0f91)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_ ([#10](https://github.com/stacksjs/ts-images/issues/10), [#10](https://github.com/stacksjs/ts-images/issues/10))
- Merge pull request #18 from stacksjs/buddy-bot/update-major-update---buddy-bot-1756793293034 ([69b845b](https://github.com/stacksjs/ts-images/commit/69b845b)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_ ([#18](https://github.com/stacksjs/ts-images/issues/18), [#18](https://github.com/stacksjs/ts-images/issues/18))
- Merge branch 'main' into buddy-bot/update-major-update---buddy-bot-1756793293034 ([cd488d3](https://github.com/stacksjs/ts-images/commit/cd488d3)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_
- Merge pull request #13 from stacksjs/buddy-bot/update-major-update---actions/checkout-1756224859769 ([35ffea5](https://github.com/stacksjs/ts-images/commit/35ffea5)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_ ([#13](https://github.com/stacksjs/ts-images/issues/13), [#13](https://github.com/stacksjs/ts-images/issues/13))
- Merge pull request #19 from stacksjs/buddy-bot/update-non-major-updates-1756829200926 ([bd28057](https://github.com/stacksjs/ts-images/commit/bd28057)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_ ([#19](https://github.com/stacksjs/ts-images/issues/19), [#19](https://github.com/stacksjs/ts-images/issues/19))

## Contributors

- _Adelino Ngomacha <adelinob335@gmail.com>_
- _Chris <chrisbreuer93@gmail.com>_
- _Michael Vincent Caballero <mike.cabz32@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_
- _cab-mikee <mike.cabz32@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

[Compare changes](https://github.com/stacksjs/ts-images/compare/v0.1.6...HEAD)

## 🐛 Bug Fixes

- restore tests with sharp-free rewrite + fix imgx→ts-images rename ([8c6b50d](https://github.com/stacksjs/ts-images/commit/8c6b50d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- typecheck + lint clean (no cac, no sharp) ([7326372](https://github.com/stacksjs/ts-images/commit/7326372)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- add setup-bun to publish-commit job ([a2dc0b3](https://github.com/stacksjs/ts-images/commit/a2dc0b3)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- normalize actions/checkout version tags ([c15c114](https://github.com/stacksjs/ts-images/commit/c15c114)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use pantry install in publish-commit job ([cc41964](https://github.com/stacksjs/ts-images/commit/cc41964)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- chain pantry publish:commit calls for single-arg CLI ([83dd6b2](https://github.com/stacksjs/ts-images/commit/83dd6b2)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- resolve typecheck errors ([78d832f](https://github.com/stacksjs/ts-images/commit/78d832f)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🤖 Continuous Integration

- drop redundant setup-bun (pantry installs bun via deps.yaml) ([80ff965](https://github.com/stacksjs/ts-images/commit/80ff965)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🧹 Chores

- update package.json URLs from stacksjs/imgx to stacksjs/ts-images ([278f3dd](https://github.com/stacksjs/ts-images/commit/278f3dd)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- minor updates ([918ac9d](https://github.com/stacksjs/ts-images/commit/918ac9d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([ddfaaf5](https://github.com/stacksjs/ts-images/commit/ddfaaf5)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([2086ffe](https://github.com/stacksjs/ts-images/commit/2086ffe)) _(by Chris <chrisbreuer93@gmail.com>)_
- fix CI errors ([a032bef](https://github.com/stacksjs/ts-images/commit/a032bef)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fresh install to pick up dtsx 0.9.14 and bunfig 0.15.9 ([4506769](https://github.com/stacksjs/ts-images/commit/4506769)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fresh install to pick up pickier 0.1.21 ([20d90f6](https://github.com/stacksjs/ts-images/commit/20d90f6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fix lint errors ([a294b96](https://github.com/stacksjs/ts-images/commit/a294b96)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- auto-fix lint errors ([9ca5828](https://github.com/stacksjs/ts-images/commit/9ca5828)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- include md in pickier lint extensions ([34a29ec](https://github.com/stacksjs/ts-images/commit/34a29ec)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update vscode config ([01d647f](https://github.com/stacksjs/ts-images/commit/01d647f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update dependencies ([acb0e7a](https://github.com/stacksjs/ts-images/commit/acb0e7a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- repo cleanup and modernization ([61eefbd](https://github.com/stacksjs/ts-images/commit/61eefbd)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove .zed and .cursor folders ([faf2984](https://github.com/stacksjs/ts-images/commit/faf2984)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove redundant docs/.vitepress ([aecf191](https://github.com/stacksjs/ts-images/commit/aecf191)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use Pantry action for publish-commit and add job dependencies ([e1be7ba](https://github.com/stacksjs/ts-images/commit/e1be7ba)) _(by Chris <chrisbreuer93@gmail.com>)_
- update better-dx to ^0.2.7 ([7532937](https://github.com/stacksjs/ts-images/commit/7532937)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- enrich CLAUDE.md with detailed project context from README ([00ee475](https://github.com/stacksjs/ts-images/commit/00ee475)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- replace cac with @stacksjs/clapp and update CLAUDE.md ([df03c76](https://github.com/stacksjs/ts-images/commit/df03c76)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- add proper claude code guidelines ([65f006a](https://github.com/stacksjs/ts-images/commit/65f006a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use pantry monorepo action instead of pantry-setup ([c02da00](https://github.com/stacksjs/ts-images/commit/c02da00)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([9d14679](https://github.com/stacksjs/ts-images/commit/9d14679)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([f6d3bde](https://github.com/stacksjs/ts-images/commit/f6d3bde)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([bb0c859](https://github.com/stacksjs/ts-images/commit/bb0c859)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([a937c15](https://github.com/stacksjs/ts-images/commit/a937c15)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([ebd4be7](https://github.com/stacksjs/ts-images/commit/ebd4be7)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([fb77acc](https://github.com/stacksjs/ts-images/commit/fb77acc)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([5a5e793](https://github.com/stacksjs/ts-images/commit/5a5e793)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([6cf3222](https://github.com/stacksjs/ts-images/commit/6cf3222)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b806f9d](https://github.com/stacksjs/ts-images/commit/b806f9d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1056aff](https://github.com/stacksjs/ts-images/commit/1056aff)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update dependency actions/cache to v5.0.2 (#207) ([d8d92f5](https://github.com/stacksjs/ts-images/commit/d8d92f5)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#207](https://github.com/stacksjs/ts-images/issues/207), [#207](https://github.com/stacksjs/ts-images/issues/207))
- wip ([9e1e405](https://github.com/stacksjs/ts-images/commit/9e1e405)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([93b3932](https://github.com/stacksjs/ts-images/commit/93b3932)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([bb87dd8](https://github.com/stacksjs/ts-images/commit/bb87dd8)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([701ac98](https://github.com/stacksjs/ts-images/commit/701ac98)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0d7548e](https://github.com/stacksjs/ts-images/commit/0d7548e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([6d69546](https://github.com/stacksjs/ts-images/commit/6d69546)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0b1b1f5](https://github.com/stacksjs/ts-images/commit/0b1b1f5)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([1034f2f](https://github.com/stacksjs/ts-images/commit/1034f2f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([8444315](https://github.com/stacksjs/ts-images/commit/8444315)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([2db44c4](https://github.com/stacksjs/ts-images/commit/2db44c4)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([c7696c4](https://github.com/stacksjs/ts-images/commit/c7696c4)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([96d9aa6](https://github.com/stacksjs/ts-images/commit/96d9aa6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0749673](https://github.com/stacksjs/ts-images/commit/0749673)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([823c44a](https://github.com/stacksjs/ts-images/commit/823c44a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([da2b4aa](https://github.com/stacksjs/ts-images/commit/da2b4aa)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([2498ac3](https://github.com/stacksjs/ts-images/commit/2498ac3)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([a8c407b](https://github.com/stacksjs/ts-images/commit/a8c407b)) _(by Chris <chrisbreuer93@gmail.com>)_
- wip ([e107d5e](https://github.com/stacksjs/ts-images/commit/e107d5e)) _(by Chris <chrisbreuer93@gmail.com>)_
- update cover & og-image ([9274f61](https://github.com/stacksjs/ts-images/commit/9274f61)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- add clarity and improve logging ([6016922](https://github.com/stacksjs/ts-images/commit/6016922)) _(by cab-mikee <mike.cabz32@gmail.com>)_
- **deps**: update dependency bunfig to ^0.15.0 (#21) ([a145e2a](https://github.com/stacksjs/ts-images/commit/a145e2a)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_ ([#21](https://github.com/stacksjs/ts-images/issues/21), [#21](https://github.com/stacksjs/ts-images/issues/21))
- **deps**: update actions/checkout action to v5 ([c328df5](https://github.com/stacksjs/ts-images/commit/c328df5)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_
- **deps**: update dependency buddy-bot to 0.9.7 (updated) ([69d77e8](https://github.com/stacksjs/ts-images/commit/69d77e8)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency svgo to v4 ([e4c754d](https://github.com/stacksjs/ts-images/commit/e4c754d)) _(by [renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot]))_
- **deps**: update all non-major dependencies (updated) ([573f076](https://github.com/stacksjs/ts-images/commit/573f076)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([cdf9260](https://github.com/stacksjs/ts-images/commit/cdf9260)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency actions/checkout to v5.0.0 (updated) ([d31c62e](https://github.com/stacksjs/ts-images/commit/d31c62e)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([556dcbd](https://github.com/stacksjs/ts-images/commit/556dcbd)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([9488c6b](https://github.com/stacksjs/ts-images/commit/9488c6b)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([c9557bf](https://github.com/stacksjs/ts-images/commit/c9557bf)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([cf7895d](https://github.com/stacksjs/ts-images/commit/cf7895d)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([ad52a61](https://github.com/stacksjs/ts-images/commit/ad52a61)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency buddy-bot to 0.9.7 (updated) ([e599b8d](https://github.com/stacksjs/ts-images/commit/e599b8d)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([725a201](https://github.com/stacksjs/ts-images/commit/725a201)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([694fca3](https://github.com/stacksjs/ts-images/commit/694fca3)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([9db173f](https://github.com/stacksjs/ts-images/commit/9db173f)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency buddy-bot to 0.9.5 (updated) ([c89d3ba](https://github.com/stacksjs/ts-images/commit/c89d3ba)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([19c1c89](https://github.com/stacksjs/ts-images/commit/19c1c89)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies (updated) ([a3ed368](https://github.com/stacksjs/ts-images/commit/a3ed368)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update all non-major dependencies ([137da85](https://github.com/stacksjs/ts-images/commit/137da85)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency buddy-bot to 0.9.4 ([e89c58d](https://github.com/stacksjs/ts-images/commit/e89c58d)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- **deps**: update dependency actions/checkout to v5.0.0 ([d2f463a](https://github.com/stacksjs/ts-images/commit/d2f463a)) _(by [github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>](https://github.com/github-actions[bot]))_
- update tooling ([2823950](https://github.com/stacksjs/ts-images/commit/2823950)) _(by Adelino Ngomacha <adelinob335@gmail.com>)_
- add bun-git-hooks with gitlint ([af2b139](https://github.com/stacksjs/ts-images/commit/af2b139)) _(by cab-mikee <mike.cabz32@gmail.com>)_

## 📄 Miscellaneous

- Merge pull request #20 from stacksjs/buddy-bot/update-non-major-updates-1759140383563 ([624bdd9](https://github.com/stacksjs/ts-images/commit/624bdd9)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#20](https://github.com/stacksjs/ts-images/issues/20), [#20](https://github.com/stacksjs/ts-images/issues/20))
- Merge pull request #11 from stacksjs/renovate/actions-checkout-5.x ([8eb435f](https://github.com/stacksjs/ts-images/commit/8eb435f)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_ ([#11](https://github.com/stacksjs/ts-images/issues/11), [#11](https://github.com/stacksjs/ts-images/issues/11))
- Merge pull request #10 from stacksjs/renovate/svgo-4.x ([0ff0f91](https://github.com/stacksjs/ts-images/commit/0ff0f91)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_ ([#10](https://github.com/stacksjs/ts-images/issues/10), [#10](https://github.com/stacksjs/ts-images/issues/10))
- Merge pull request #18 from stacksjs/buddy-bot/update-major-update---buddy-bot-1756793293034 ([69b845b](https://github.com/stacksjs/ts-images/commit/69b845b)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_ ([#18](https://github.com/stacksjs/ts-images/issues/18), [#18](https://github.com/stacksjs/ts-images/issues/18))
- Merge branch 'main' into buddy-bot/update-major-update---buddy-bot-1756793293034 ([cd488d3](https://github.com/stacksjs/ts-images/commit/cd488d3)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_
- Merge pull request #13 from stacksjs/buddy-bot/update-major-update---actions/checkout-1756224859769 ([35ffea5](https://github.com/stacksjs/ts-images/commit/35ffea5)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_ ([#13](https://github.com/stacksjs/ts-images/issues/13), [#13](https://github.com/stacksjs/ts-images/issues/13))
- Merge pull request #19 from stacksjs/buddy-bot/update-non-major-updates-1756829200926 ([bd28057](https://github.com/stacksjs/ts-images/commit/bd28057)) _(by Michael Vincent Caballero <mike.cabz32@gmail.com>)_ ([#19](https://github.com/stacksjs/ts-images/issues/19), [#19](https://github.com/stacksjs/ts-images/issues/19))

## Contributors

- _Adelino Ngomacha <adelinob335@gmail.com>_
- _Chris <chrisbreuer93@gmail.com>_
- _Michael Vincent Caballero <mike.cabz32@gmail.com>_
- _[renovate[bot] <29139614+renovate[bot]@users.noreply.github.com>](https://github.com/renovate[bot])_
- _cab-mikee <mike.cabz32@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

## v0.1.5...main

[compare changes](https://github.com/stacksjs/imgx/compare/v0.1.5...main)

## 🏡 Chore

- Add zipping of bins ([31f6ade](https://github.com/stacksjs/imgx/commit/31f6ade))

## ❤️ Contributors

- Chris ([@chrisbbreuer](https://github.com/chrisbbreuer))

## v0.1.4...main

[compare changes](https://github.com/stacksjs/imgx/compare/v0.1.4...main)

## 🏡 Chore

- Use Bun.Glob ([8c5b11c](https://github.com/stacksjs/imgx/commit/8c5b11c))

## ❤️ Contributors

- Chris ([@chrisbbreuer](https://github.com/chrisbbreuer))

## v0.1.3...main

[compare changes](https://github.com/stacksjs/imgx/compare/v0.1.3...main)

## 🏡 Chore

- Adjust build ([fa0bcca](https://github.com/stacksjs/imgx/commit/fa0bcca))

## ❤️ Contributors

- Chris ([@chrisbbreuer](https://github.com/chrisbbreuer))

## v0.1.2...v0.1.2

[compare changes](https://github.com/stacksjs/imgx/compare/v0.1.2...v0.1.2)

## v0.1.1...main

[compare changes](https://github.com/stacksjs/imgx/compare/v0.1.1...main)

## 🏡 Chore

- Use dtsx to generate types ([870b7fd](https://github.com/stacksjs/imgx/commit/870b7fd))

## ❤️ Contributors

- Chris ([@chrisbbreuer](https://github.com/chrisbbreuer))

## v0.1.0...main

[compare changes](https://github.com/stacksjs/imgx/compare/v0.1.0...main)

## 🏡 Chore

- Use release script ([588a552](https://github.com/stacksjs/imgx/commit/588a552))

## ❤️ Contributors

- Chris ([@chrisbbreuer](https://github.com/chrisbbreuer))

## ...main

## 🚀 Enhancements

- Add github preset ([6b9df15](https://github.com/stacksjs/imgx/commit/6b9df15))

## 📖 Documentation

- Update index ([94698b5](https://github.com/stacksjs/imgx/commit/94698b5))
- Adjust documentation ([b290cab](https://github.com/stacksjs/imgx/commit/b290cab))
- Add api config page ([a2873b0](https://github.com/stacksjs/imgx/commit/a2873b0))
- Add more pages ([43cadff](https://github.com/stacksjs/imgx/commit/43cadff))

## 🏡 Chore

- Initial commit ([fdb8038](https://github.com/stacksjs/imgx/commit/fdb8038))
- Wip ([acec9b7](https://github.com/stacksjs/imgx/commit/acec9b7))
- Update readme ([cd5d505](https://github.com/stacksjs/imgx/commit/cd5d505))
- Add placeholder tests ([5acae29](https://github.com/stacksjs/imgx/commit/5acae29))
- Wip ([d6ee00c](https://github.com/stacksjs/imgx/commit/d6ee00c))
- Add github funding info ([c9eda13](https://github.com/stacksjs/imgx/commit/c9eda13))
- Add `open_collective` funding info ([22ad651](https://github.com/stacksjs/imgx/commit/22ad651))
- Minor updates ([dd5587b](https://github.com/stacksjs/imgx/commit/dd5587b))
- Enhance funding and fix lint ([50d058b](https://github.com/stacksjs/imgx/commit/50d058b))
- Add stacks docs and cursor rule ([71063eb](https://github.com/stacksjs/imgx/commit/71063eb))
- Bin build changes and stargazers ([b4d36f7](https://github.com/stacksjs/imgx/commit/b4d36f7))
- Wip ([68b366b](https://github.com/stacksjs/imgx/commit/68b366b))
- Wip ([5be65a1](https://github.com/stacksjs/imgx/commit/5be65a1))
- Wip ([5eb93b3](https://github.com/stacksjs/imgx/commit/5eb93b3))
- Wip ([bcb1f09](https://github.com/stacksjs/imgx/commit/bcb1f09))
- Wip ([8454d58](https://github.com/stacksjs/imgx/commit/8454d58))
- Wip ([ce059bd](https://github.com/stacksjs/imgx/commit/ce059bd))
- Wip ([e86494d](https://github.com/stacksjs/imgx/commit/e86494d))
- Wip ([21bb57b](https://github.com/stacksjs/imgx/commit/21bb57b))
- Wip ([037e8f8](https://github.com/stacksjs/imgx/commit/037e8f8))
- Wip ([8f3252d](https://github.com/stacksjs/imgx/commit/8f3252d))
- Update readme ([0db9480](https://github.com/stacksjs/imgx/commit/0db9480))
- Adjust workflows ([211a268](https://github.com/stacksjs/imgx/commit/211a268))
- Build updates ([ddbe856](https://github.com/stacksjs/imgx/commit/ddbe856))
- Lint ([71e7962](https://github.com/stacksjs/imgx/commit/71e7962))
- Adjust ci workflow ([0245058](https://github.com/stacksjs/imgx/commit/0245058))
- Adjust names ([b642d15](https://github.com/stacksjs/imgx/commit/b642d15))
- Adjust intro ([7f5a47e](https://github.com/stacksjs/imgx/commit/7f5a47e))

## ❤️ Contributors

- Chris ([@chrisbbreuer](https://github.com/chrisbbreuer))
- Test User ([@osintorg](https://github.com/osintorg))

## v0.9.0...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.9.0...main)

## 🏡 Chore

- Update bun version ([13d6955](https://github.com/stacksjs/rpx/commit/13d6955))
- Improve node support ([bba6f59](https://github.com/stacksjs/rpx/commit/bba6f59))
- Remove include option ([631c382](https://github.com/stacksjs/rpx/commit/631c382))
- Lint ([67d36c8](https://github.com/stacksjs/rpx/commit/67d36c8))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.8.1...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.8.1...main)

## 🩹 Fixes

- Properly utilize cleanup ([2128973](https://github.com/stacksjs/rpx/commit/2128973))

## 🏡 Chore

- Config changes ([51d56d2](https://github.com/stacksjs/rpx/commit/51d56d2))
- Minor adjustments ([5d81278](https://github.com/stacksjs/rpx/commit/5d81278))
- Update tlsx ([31581b8](https://github.com/stacksjs/rpx/commit/31581b8))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))
- Cab-mikee ([@cab-mikee](http://github.com/cab-mikee))

## v0.8.0...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.8.0...main)

## 🏡 Chore

- Update eslint ([ac666c7](https://github.com/stacksjs/rpx/commit/ac666c7))
- Enhance docs ([05f937b](https://github.com/stacksjs/rpx/commit/05f937b))
- Enhance docs ([ce6ee4b](https://github.com/stacksjs/rpx/commit/ce6ee4b))
- Added iconify-json/carbon ([5fe085d](https://github.com/stacksjs/rpx/commit/5fe085d))
- Change unocss version ([c9d2481](https://github.com/stacksjs/rpx/commit/c9d2481))
- Enhance contributor content ([1a80f1f](https://github.com/stacksjs/rpx/commit/1a80f1f))
- Readme and lint  changes ([b91147d](https://github.com/stacksjs/rpx/commit/b91147d))
- Enhance config ([0892893](https://github.com/stacksjs/rpx/commit/0892893))
- Add bun lock text file ([f3a4fc9](https://github.com/stacksjs/rpx/commit/f3a4fc9))
- Build for node ([303473b](https://github.com/stacksjs/rpx/commit/303473b))
- Use only dev deps ([d1b7c9d](https://github.com/stacksjs/rpx/commit/d1b7c9d))
- Lint ([4b6b191](https://github.com/stacksjs/rpx/commit/4b6b191))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))
- Cab-mikee ([@cab-mikee](http://github.com/cab-mikee))

## v0.7.1...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.7.1...main)

## 🚀 Enhancements

- Allow for cleaning up certificates ([a22b7d7](https://github.com/stacksjs/rpx/commit/a22b7d7))

## 🏡 Chore

- Update bun ([434a163](https://github.com/stacksjs/rpx/commit/434a163))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.7.0...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.7.0...main)

## 🩹 Fixes

- Properly pass vitePluginUsage ([f5b520b](https://github.com/stacksjs/rpx/commit/f5b520b))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.6.5...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.6.5...main)

## 🚀 Enhancements

- Allow for vite plugin usage ([64d7852](https://github.com/stacksjs/rpx/commit/64d7852))

## 🏡 Chore

- Docs updates ([5672ee8](https://github.com/stacksjs/rpx/commit/5672ee8))
- Docs updates ([79ce3c6](https://github.com/stacksjs/rpx/commit/79ce3c6))
- Add default docs theme ([eadc187](https://github.com/stacksjs/rpx/commit/eadc187))
- Wip ([a8566e0](https://github.com/stacksjs/rpx/commit/a8566e0))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.6.4...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.6.4...main)

## 🏡 Chore

- Update tlsx ([b5f1fc8](https://github.com/stacksjs/rpx/commit/b5f1fc8))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.6.3...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.6.3...main)

## 🏡 Chore

- Remove ununsed import ([3facd5f](https://github.com/stacksjs/rpx/commit/3facd5f))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.6.2...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.6.2...main)

## 🩹 Fixes

- Paths after splitting ([bb64b43](https://github.com/stacksjs/rpx/commit/bb64b43))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.6.1...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.6.1...main)

## 🏡 Chore

- Add splitting to build ([e74cdaf](https://github.com/stacksjs/rpx/commit/e74cdaf))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.6.0...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.6.0...main)

## 🏡 Chore

- Update readme examples ([4284e7e](https://github.com/stacksjs/rpx/commit/4284e7e))
- Minify build ([a00f9e6](https://github.com/stacksjs/rpx/commit/a00f9e6))
- Add bun options ([96bbef6](https://github.com/stacksjs/rpx/commit/96bbef6))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.5.1...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.5.1...main)

## 🚀 Enhancements

- Add cleanUrls option ([52ab5f8](https://github.com/stacksjs/rpx/commit/52ab5f8))

## 🏡 Chore

- Add eslint comments ([cd13a99](https://github.com/stacksjs/rpx/commit/cd13a99))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.5.0...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.5.0...main)

## 🏡 Chore

- Move some functionality to utils ([5d1effc](https://github.com/stacksjs/rpx/commit/5d1effc))
- Adjust sudo handling ([dd194be](https://github.com/stacksjs/rpx/commit/dd194be))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.4.1...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.4.1...main)

## 🏡 Chore

- Wip ([022f58e](https://github.com/stacksjs/rpx/commit/022f58e))
- Several improvements ([1e6266c](https://github.com/stacksjs/rpx/commit/1e6266c))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.4.0...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.4.0...main)

## 🏡 Chore

- Update readme ([08e61e8](https://github.com/stacksjs/rpx/commit/08e61e8))
- Ensure verbose is configurable ([0c2bb22](https://github.com/stacksjs/rpx/commit/0c2bb22))
- Add default export ([c064d8d](https://github.com/stacksjs/rpx/commit/c064d8d))
- Ensure verbose is false by default ([ee341b2](https://github.com/stacksjs/rpx/commit/ee341b2))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.3.1...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.3.1...main)

## 🚀 Enhancements

- Ensure multiple proxies work ([7420091](https://github.com/stacksjs/rpx/commit/7420091))

## 🩹 Fixes

- Ensure /etc/hosts is cleaned if configured ([501027c](https://github.com/stacksjs/rpx/commit/501027c))

## 🏡 Chore

- Several updates ([b519c5b](https://github.com/stacksjs/rpx/commit/b519c5b))
- Lint ([c47d212](https://github.com/stacksjs/rpx/commit/c47d212))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.3.0...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.3.0...main)

## 🏡 Chore

- Adjust readme ([8fd4f68](https://github.com/stacksjs/rpx/commit/8fd4f68))
- Some cleanup ([d8bf326](https://github.com/stacksjs/rpx/commit/d8bf326))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.2.0...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.2.0...main)

## 🚀 Enhancements

- /etc/hosts management ([53c930f](https://github.com/stacksjs/rpx/commit/53c930f))

## 🏡 Chore

- Update tlsx ([562613d](https://github.com/stacksjs/rpx/commit/562613d))
- Improve httpsConfig handling ([5d62350](https://github.com/stacksjs/rpx/commit/5d62350))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.1.1...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.1.1...main)

## 🚀 Enhancements

- Allow for `https` boolean ([6153960](https://github.com/stacksjs/rpx/commit/6153960))

## 🏡 Chore

- Export cleanup ([5565a04](https://github.com/stacksjs/rpx/commit/5565a04))
- Reset tests ([a758d40](https://github.com/stacksjs/rpx/commit/a758d40))
- Update readme ([10bdade](https://github.com/stacksjs/rpx/commit/10bdade))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.1.0...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.1.0...main)

## 🚀 Enhancements

- Attach binaries ([a2453d1](https://github.com/stacksjs/rpx/commit/a2453d1))
- Auto generate ssl certs ([7f50167](https://github.com/stacksjs/rpx/commit/7f50167))

## 🏡 Chore

- Adjust lint:fix ([bfb06a4](https://github.com/stacksjs/rpx/commit/bfb06a4))
- Add stacks/biome-config ([553492b](https://github.com/stacksjs/rpx/commit/553492b))
- Add test to handle whether port 80 is in use ([b0c494c](https://github.com/stacksjs/rpx/commit/b0c494c))
- Adjust readme ([92e5fa2](https://github.com/stacksjs/rpx/commit/92e5fa2))
- Adjust cover ([d1fcac8](https://github.com/stacksjs/rpx/commit/d1fcac8))
- Adjust readme ([ecd9b5c](https://github.com/stacksjs/rpx/commit/ecd9b5c))
- Wip ([2ab3250](https://github.com/stacksjs/rpx/commit/2ab3250))
- Several improvements ([f33d379](https://github.com/stacksjs/rpx/commit/f33d379))
- Housekeeping ([1cdf696](https://github.com/stacksjs/rpx/commit/1cdf696))
- Core refactor ([8996c0c](https://github.com/stacksjs/rpx/commit/8996c0c))
- Get https to work ([4782f43](https://github.com/stacksjs/rpx/commit/4782f43))
- Resolve type errors ([4e30d5d](https://github.com/stacksjs/rpx/commit/4e30d5d))
- Lint ([1529f60](https://github.com/stacksjs/rpx/commit/1529f60))
- Adjust vscode settings ([c095ad1](https://github.com/stacksjs/rpx/commit/c095ad1))

## ❤️ Contributors

- Chris ([@chrisbbreuer](http://github.com/chrisbbreuer))

## v0.0.1...main

[compare changes](https://github.com/stacksjs/rpx/compare/v0.0.1...main)

## 🏡 Chore

- Wip ([c5e31d5](https://github.com/stacksjs/rpx/commit/c5e31d5))
- Wip ([6020df1](https://github.com/stacksjs/rpx/commit/6020df1))
- Wip ([be3dde1](https://github.com/stacksjs/rpx/commit/be3dde1))
- Wip ([e9e0feb](https://github.com/stacksjs/rpx/commit/e9e0feb))
- Wip ([383854c](https://github.com/stacksjs/rpx/commit/383854c))
- Wip ([363445b](https://github.com/stacksjs/rpx/commit/363445b))
- Add `rp` ([beced3c](https://github.com/stacksjs/rpx/commit/beced3c))
- Wip ([99cf0df](https://github.com/stacksjs/rpx/commit/99cf0df))
- Wip ([c9341a4](https://github.com/stacksjs/rpx/commit/c9341a4))
- Use `bun publish` ([6f6ae9d](https://github.com/stacksjs/rpx/commit/6f6ae9d))
- Add tests ([da19c51](https://github.com/stacksjs/rpx/commit/da19c51))
- Ignore docs cache ([81f2296](https://github.com/stacksjs/rpx/commit/81f2296))
- Use bunx ([ec65717](https://github.com/stacksjs/rpx/commit/ec65717))
- Adjust examples ([d4745fc](https://github.com/stacksjs/rpx/commit/d4745fc))
- Adjust build process ([1e5c63c](https://github.com/stacksjs/rpx/commit/1e5c63c))
- Remove postcompile ([52a9bc6](https://github.com/stacksjs/rpx/commit/52a9bc6))
- Remove lint:fix-unsafe ([91ad947](https://github.com/stacksjs/rpx/commit/91ad947))

## ❤️ Contributors

- Chris <chrisbreuer93@gmail.com>

## ...main

## 🏡 Chore

- Initial commit ([beb4d96](https://github.com/stacksjs/rpx/commit/beb4d96))
- Wip ([8e3fce6](https://github.com/stacksjs/rpx/commit/8e3fce6))
- Wip ([bbb6783](https://github.com/stacksjs/rpx/commit/bbb6783))
- Wip ([2cfb363](https://github.com/stacksjs/rpx/commit/2cfb363))
- Wip ([6bb85ac](https://github.com/stacksjs/rpx/commit/6bb85ac))
- Wip ([602c9e1](https://github.com/stacksjs/rpx/commit/602c9e1))
- Wip ([5986105](https://github.com/stacksjs/rpx/commit/5986105))
- Wip ([c2bfec6](https://github.com/stacksjs/rpx/commit/c2bfec6))
- Wip ([454dd58](https://github.com/stacksjs/rpx/commit/454dd58))
- Wip ([b55ae41](https://github.com/stacksjs/rpx/commit/b55ae41))
- Wip ([e2f1350](https://github.com/stacksjs/rpx/commit/e2f1350))
- Wip ([61b2aa5](https://github.com/stacksjs/rpx/commit/61b2aa5))
- Wip ([a80283b](https://github.com/stacksjs/rpx/commit/a80283b))
- Wip ([97b9b16](https://github.com/stacksjs/rpx/commit/97b9b16))
- Wip ([fc8d633](https://github.com/stacksjs/rpx/commit/fc8d633))
- Wip ([e924f9c](https://github.com/stacksjs/rpx/commit/e924f9c))
- Wip ([249e8fa](https://github.com/stacksjs/rpx/commit/249e8fa))
- Wip ([1045bb1](https://github.com/stacksjs/rpx/commit/1045bb1))
- Wip ([c0a8bad](https://github.com/stacksjs/rpx/commit/c0a8bad))
- Wip ([f28b118](https://github.com/stacksjs/rpx/commit/f28b118))
- Wip ([712a5bf](https://github.com/stacksjs/rpx/commit/712a5bf))
- Wip ([2786e8d](https://github.com/stacksjs/rpx/commit/2786e8d))
- Wip ([1290366](https://github.com/stacksjs/rpx/commit/1290366))
- Wip ([030a8b7](https://github.com/stacksjs/rpx/commit/030a8b7))
- Wip ([2116f75](https://github.com/stacksjs/rpx/commit/2116f75))
- Wip ([5352f7a](https://github.com/stacksjs/rpx/commit/5352f7a))
- Wip ([1b99dd0](https://github.com/stacksjs/rpx/commit/1b99dd0))

## ❤️ Contributors

- Chris <chrisbreuer93@gmail.com>
