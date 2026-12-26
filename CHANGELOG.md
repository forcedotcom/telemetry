## [8.0.6](https://github.com/forcedotcom/telemetry/compare/8.0.5...8.0.6) (2026-12-26)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.8.2 to 9.8.3 ([a9d04e0](https://github.com/forcedotcom/telemetry/commit/a9d04e0455a1f8a2ec8bcfeb9b4de754b4a50775))



## [8.0.5](https://github.com/forcedotcom/telemetry/compare/8.0.4...8.0.5) (2026-12-24)


### Bug Fixes

* **deps:** bump http-cache-semantics from 4.2.0 to 4.3.0 ([65d367a](https://github.com/forcedotcom/telemetry/commit/65d367a708a51fbdde200417c775c8b071b84022))



## [8.0.4](https://github.com/forcedotcom/telemetry/compare/8.0.3...8.0.4) (2026-12-19)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.6.6 to 9.8.2 ([abcdf90](https://github.com/forcedotcom/telemetry/commit/abcdf907ad801f5f25c6830cf6d5331099d994b4))



## [8.0.3](https://github.com/forcedotcom/telemetry/compare/8.0.2...8.0.3) (2026-12-16)


### Bug Fixes

* **deps:** bump semver from 5.7.2 to 5.7.3 ([df2dee1](https://github.com/forcedotcom/telemetry/commit/df2dee17d5e9227ed3809687009dfa74f2ad718c))



## [8.0.2](https://github.com/forcedotcom/telemetry/compare/8.0.1...8.0.2) (2026-12-12)


### Bug Fixes

* **deps:** bump @salesforce/kit from 4.0.10 to 4.0.12 ([dbbc854](https://github.com/forcedotcom/telemetry/commit/dbbc85427387a7c614555d7a3b2daa14fb11c06c))



## [8.0.1](https://github.com/forcedotcom/telemetry/compare/8.0.0...8.0.1) (2026-12-12)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.6.0 to 9.6.6 ([f24f4ef](https://github.com/forcedotcom/telemetry/commit/f24f4eff78b83685c1f8a491d738b8cde6af3218))



# [8.0.0](https://github.com/forcedotcom/telemetry/compare/7.1.28...8.0.0) (2026-12-08)


* feat!: make App Insights auto-collectors opt-in ([0a9330e](https://github.com/forcedotcom/telemetry/commit/0a9330e02dd70095050f4e98c8d29a1237f6adf2))


### BREAKING CHANGES

* App Insights auto-collection of performance counters,
extended and pre-aggregated metrics, heartbeat, requests, dependencies,
console and external loggers is now off by default. Pass
`autoCollect: { <collector>: true }` to TelemetryReporter.create() to
turn a collector back on.

@W-25126621@



## [7.1.28](https://github.com/forcedotcom/telemetry/compare/7.1.27...7.1.28) (2026-12-02)


### Bug Fixes

* **deps:** bump websocket-driver from 0.7.5 to 0.8.3 ([fd8d8e4](https://github.com/forcedotcom/telemetry/commit/fd8d8e4441f53e69282a33dc3d2ed9bf1c846bb1))



## [7.1.27](https://github.com/forcedotcom/telemetry/compare/7.1.26...7.1.27) (2026-12-02)


### Bug Fixes

* **deps:** bump cross-spawn from 7.0.6 to 7.1.2 ([00102d5](https://github.com/forcedotcom/telemetry/commit/00102d52bed5c90bcecbdbe138bd0b0a536639b0))



## [7.1.26](https://github.com/forcedotcom/telemetry/compare/7.1.25...7.1.26) (2026-12-01)


### Bug Fixes

* bump proxy-agent to v8 ([902fc06](https://github.com/forcedotcom/telemetry/commit/902fc066697e785e320fe441c5cf367ba2f8eac5))



## [7.1.25](https://github.com/forcedotcom/telemetry/compare/7.1.24...7.1.25) (2026-11-28)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.5.0 to 9.6.0 ([3d68ee3](https://github.com/forcedotcom/telemetry/commit/3d68ee305ffad60548c77065255b7b38dec823bd))



## [7.1.24](https://github.com/forcedotcom/telemetry/compare/7.1.23...7.1.24) (2026-11-21)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.4.6 to 9.5.0 ([848c239](https://github.com/forcedotcom/telemetry/commit/848c239f6ed74cac00742ad27288d61f06a1d973))



## [7.1.23](https://github.com/forcedotcom/telemetry/compare/7.1.22...7.1.23) (2026-11-15)


### Bug Fixes

* **deps:** bump @salesforce/kit from 4.0.9 to 4.0.10 ([a0fe01c](https://github.com/forcedotcom/telemetry/commit/a0fe01c66b87e22e0af9534fb9eab5dc77fb43ae))



## [7.1.22](https://github.com/forcedotcom/telemetry/compare/7.1.21...7.1.22) (2026-11-14)


### Bug Fixes

* **deps:** bump @salesforce/o11y-reporter from 1.11.0 to 1.12.0 ([6ca3661](https://github.com/forcedotcom/telemetry/commit/6ca3661eb084d13f353b5f3af64d2206a6fb048c))



## [7.1.21](https://github.com/forcedotcom/telemetry/compare/7.1.20...7.1.21) (2026-11-14)


### Bug Fixes

* **deps:** bump brace-expansion from 1.1.12 to 1.1.22 ([8a495b1](https://github.com/forcedotcom/telemetry/commit/8a495b18c59b3b51bf9417b8a1d012f75647d799))



## [7.1.20](https://github.com/forcedotcom/telemetry/compare/7.1.19...7.1.20) (2026-11-14)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.4.4 to 9.4.6 ([b64ec36](https://github.com/forcedotcom/telemetry/commit/b64ec36018f56c974e3cd080b6d288720bb3ae15))



## [7.1.19](https://github.com/forcedotcom/telemetry/compare/7.1.18...7.1.19) (2026-11-07)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.4.1 to 9.4.4 ([95be971](https://github.com/forcedotcom/telemetry/commit/95be9714cab8a19943d7427a411f9426d5f441b3))



## [7.1.18](https://github.com/forcedotcom/telemetry/compare/7.1.17...7.1.18) (2026-11-07)


### Bug Fixes

* **deps:** bump @salesforce/kit from 4.0.8 to 4.0.9 ([44c130f](https://github.com/forcedotcom/telemetry/commit/44c130f2c233e4e4af50de6c0e0b3c5e88169480))



## [7.1.17](https://github.com/forcedotcom/telemetry/compare/7.1.16...7.1.17) (2026-11-01)


### Bug Fixes

* **deps:** bump js-yaml from 3.14.2 to 3.15.2 ([09f78b1](https://github.com/forcedotcom/telemetry/commit/09f78b1fdbe55443d1f3ee995ea2b7510e2dc725))



## [7.1.16](https://github.com/forcedotcom/telemetry/compare/7.1.15...7.1.16) (2026-10-31)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.4.0 to 9.4.1 ([485c5ab](https://github.com/forcedotcom/telemetry/commit/485c5ab698f067cea08c02f4b9b17b4154a2f37f))



## [7.1.15](https://github.com/forcedotcom/telemetry/compare/7.1.14...7.1.15) (2026-10-31)


### Bug Fixes

* **deps:** bump @salesforce/kit from 4.0.1 to 4.0.8 ([99a228f](https://github.com/forcedotcom/telemetry/commit/99a228f985ba24471a5b0a736446f33cf4aae42a))



## [7.1.14](https://github.com/forcedotcom/telemetry/compare/7.1.13...7.1.14) (2026-10-25)


### Bug Fixes

* **deps:** bump ip-address from 10.7.2 to 10.7.4 ([a886b55](https://github.com/forcedotcom/telemetry/commit/a886b55a1a873b7d0cea721f5369307c8bb51ce7))



## [7.1.13](https://github.com/forcedotcom/telemetry/compare/7.1.12...7.1.13) (2026-10-25)


### Bug Fixes

* **deps:** bump zod from 4.3.6 to 4.6.7 ([1ff208f](https://github.com/forcedotcom/telemetry/commit/1ff208fec6952b024cf190bd6d6a2e8afd78fbb7))



## [7.1.12](https://github.com/forcedotcom/telemetry/compare/7.1.11...7.1.12) (2026-10-24)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.8 to 3.1.9 ([661aa93](https://github.com/forcedotcom/telemetry/commit/661aa93ebbd55c741aaf733306d5bcd69ec18e23))



## [7.1.11](https://github.com/forcedotcom/telemetry/compare/7.1.10...7.1.11) (2026-10-24)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.3.6 to 9.4.0 ([a42bb1c](https://github.com/forcedotcom/telemetry/commit/a42bb1cd3bdd3000129e01b8b2cc3de77dfb7634))



## [7.1.10](https://github.com/forcedotcom/telemetry/compare/7.1.9...7.1.10) (2026-10-22)


### Bug Fixes

* **deps:** bump markdown-it from 14.3.1 to 14.3.3 ([3254881](https://github.com/forcedotcom/telemetry/commit/3254881dd0880931606050e2a54a56f737ef04ff))



## [7.1.9](https://github.com/forcedotcom/telemetry/compare/7.1.8...7.1.9) (2026-10-17)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.2.2 to 9.3.6 ([d81e020](https://github.com/forcedotcom/telemetry/commit/d81e020267e1b16928b0fb8c3db06f73511fa314))



## [7.1.8](https://github.com/forcedotcom/telemetry/compare/7.1.7...7.1.8) (2026-10-11)


### Bug Fixes

* **deps:** bump undici from 8.10.0 to 8.11.2 ([e8a86f2](https://github.com/forcedotcom/telemetry/commit/e8a86f28d6e91bba6eed10b2580512d148d04e83))



## [7.1.7](https://github.com/forcedotcom/telemetry/compare/7.1.6...7.1.7) (2026-10-10)


### Bug Fixes

* **deps:** bump ip-address from 10.4.0 to 10.7.2 ([c43de7a](https://github.com/forcedotcom/telemetry/commit/c43de7af92ab246a01b7bac807861bbbd0824b77))



## [7.1.6](https://github.com/forcedotcom/telemetry/compare/7.1.5...7.1.6) (2026-10-10)


### Bug Fixes

* **deps:** bump @salesforce/kit from 4.0.0 to 4.0.1 ([b98f633](https://github.com/forcedotcom/telemetry/commit/b98f63333fa18eeb235ab8cbc0bbbc30015573a8))



## [7.1.5](https://github.com/forcedotcom/telemetry/compare/7.1.4...7.1.5) (2026-10-10)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.2.0 to 9.2.2 ([04632d9](https://github.com/forcedotcom/telemetry/commit/04632d9d0617bb025132ee0194d0b896fd175431))



## [7.1.4](https://github.com/forcedotcom/telemetry/compare/7.1.3...7.1.4) (2026-10-09)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.5 to 3.1.8 ([cb50178](https://github.com/forcedotcom/telemetry/commit/cb50178cc081b09783e721caa53e8218a546e3c0))



## [7.1.3](https://github.com/forcedotcom/telemetry/compare/7.1.2...7.1.3) (2026-10-09)


### Bug Fixes

* **deps:** bump fast-copy from 3.0.2 to 3.1.0 ([a78a8da](https://github.com/forcedotcom/telemetry/commit/a78a8da59c8fe7713416f66b9667bfa953e4cf11))



## [7.1.2](https://github.com/forcedotcom/telemetry/compare/7.1.1...7.1.2) (2026-10-09)


### Bug Fixes

* **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([a6d1808](https://github.com/forcedotcom/telemetry/commit/a6d18087fddd42e9e984f66161634f719af5d531))



## [7.1.1](https://github.com/forcedotcom/telemetry/compare/7.1.0...7.1.1) (2026-09-28)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.1.10 to 9.2.0 ([d774a79](https://github.com/forcedotcom/telemetry/commit/d774a797fa6fe1c4224ae262b5a43c4a70d94510))



# [7.1.0](https://github.com/forcedotcom/telemetry/compare/7.0.6...7.1.0) (2026-09-28)


### Features

* @W-23948128 forward Falcon config and default O11y appName to extensionName ([000f338](https://github.com/forcedotcom/telemetry/commit/000f33817cbc4ac948a6bcdfca5904b35bf923a8))



## [7.0.6](https://github.com/forcedotcom/telemetry/compare/7.0.5...7.0.6) (2026-08-15)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.1.0 to 9.1.2 ([a76cfdd](https://github.com/forcedotcom/telemetry/commit/a76cfdda431200f1c5c6072f48f5ade29db41d5b))



## [7.0.5](https://github.com/forcedotcom/telemetry/compare/7.0.4...7.0.5) (2026-08-12)


### Bug Fixes

* add @types/* deps via dev-scripts 13.0.2 @W-23474629@ ([36a48fb](https://github.com/forcedotcom/telemetry/commit/36a48fb23e7dc3a7b8c7fcc891efe2c23f0c902e))



## [7.0.4](https://github.com/forcedotcom/telemetry/compare/7.0.3...7.0.4) (2026-08-08)


### Bug Fixes

* **deps:** bump @salesforce/core from 9.0.0 to 9.1.0 ([9dc6044](https://github.com/forcedotcom/telemetry/commit/9dc6044c5c85d613dbf794fdee128752ff5f23c6))



## [7.0.3](https://github.com/forcedotcom/telemetry/compare/7.0.2...7.0.3) (2026-08-04)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.4 to 3.1.5 ([7e6efca](https://github.com/forcedotcom/telemetry/commit/7e6efcac36b5a9caba0a1c15c547668659739c44))



## [7.0.2](https://github.com/forcedotcom/telemetry/compare/7.0.1...7.0.2) (2026-08-04)


### Bug Fixes

* **deps:** bump ip-address from 10.2.0 to 10.4.0 ([58c762c](https://github.com/forcedotcom/telemetry/commit/58c762ca5f93f04f34a980abf5e2c7c88538d18c))



## [7.0.1](https://github.com/forcedotcom/telemetry/compare/7.0.0...7.0.1) (2026-08-04)


### Bug Fixes

* **deps:** bump undici from 8.5.0 to 8.10.0 ([02243c7](https://github.com/forcedotcom/telemetry/commit/02243c7571a07e5cfd471d8669411c2d67b4d73a))



# [7.0.0](https://github.com/forcedotcom/telemetry/compare/6.8.40...7.0.0) (2026-07-29)


* feat!: require Node >=22, drop EOL Node versions @W-23480655@ ([5906f4e](https://github.com/forcedotcom/telemetry/commit/5906f4e1e7999becf5514797d42c157c3cbb15dc))


### BREAKING CHANGES

* engines.node raised to >=22.0.0, dropping support for Node 18 and 20

- engines.node bumped to >=22.0.0
- @salesforce/kit bumped to ^4.0.0
- @salesforce/core bumped to ^9.0.0
- added skipLibCheck for pino type compat



## [6.8.40](https://github.com/forcedotcom/telemetry/compare/6.8.39...6.8.40) (2026-07-25)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.2 to 3.1.4 ([584a7fc](https://github.com/forcedotcom/telemetry/commit/584a7fced04d9d9b3790eab076a5c99fb922feee))



## [6.8.39](https://github.com/forcedotcom/telemetry/compare/6.8.38...6.8.39) (2026-07-24)


### Bug Fixes

* **deps:** bump linkify-it from 5.0.1 to 5.0.2 ([1f69b4d](https://github.com/forcedotcom/telemetry/commit/1f69b4dc49483846741e2592853b8c996ebf04ce))



## [6.8.38](https://github.com/forcedotcom/telemetry/compare/6.8.37...6.8.38) (2026-07-18)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.32.2 to 8.32.4 ([fabeb14](https://github.com/forcedotcom/telemetry/commit/fabeb14c7a6c2a4f8c91a29f00caf668ba8c443a))



## [6.8.37](https://github.com/forcedotcom/telemetry/compare/6.8.36...6.8.37) (2026-07-16)


### Bug Fixes

* **deps:** bump websocket-driver from 0.7.4 to 0.7.5 ([ddefb32](https://github.com/forcedotcom/telemetry/commit/ddefb328f5045974f449eefcf8585c769e5354dc))



## [6.8.36](https://github.com/forcedotcom/telemetry/compare/6.8.35...6.8.36) (2026-07-11)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.31.5 to 8.32.2 ([f11b75d](https://github.com/forcedotcom/telemetry/commit/f11b75d7b80ac45145c22812ea54808f304edfdd))



## [6.8.35](https://github.com/forcedotcom/telemetry/compare/6.8.34...6.8.35) (2026-07-04)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.31.4 to 8.31.5 ([fb37c62](https://github.com/forcedotcom/telemetry/commit/fb37c62b946e27b8b2da70865a8656c7e4b8d982))



## [6.8.34](https://github.com/forcedotcom/telemetry/compare/6.8.33...6.8.34) (2026-06-27)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.31.2 to 8.31.4 ([3368a7f](https://github.com/forcedotcom/telemetry/commit/3368a7fc1a19fc6e2cbb3c8956304652210ce092))



## [6.8.33](https://github.com/forcedotcom/telemetry/compare/6.8.32...6.8.33) (2026-06-27)


### Bug Fixes

* **deps:** bump @salesforce/o11y-reporter from 1.8.4 to 1.8.5 ([f4fb7b3](https://github.com/forcedotcom/telemetry/commit/f4fb7b317b6dbcaa89ccbb538f5514838d8deb39))



## [6.8.32](https://github.com/forcedotcom/telemetry/compare/6.8.31...6.8.32) (2026-06-20)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.31.1 to 8.31.2 ([c06cb39](https://github.com/forcedotcom/telemetry/commit/c06cb395e274f0405a9b5136fcfa68e1673decf0))



## [6.8.31](https://github.com/forcedotcom/telemetry/compare/6.8.30...6.8.31) (2026-06-18)


### Bug Fixes

* **deps:** bump form-data from 4.0.5 to 4.0.6 ([05b51ee](https://github.com/forcedotcom/telemetry/commit/05b51eeb41b5acb12742765c52383a09260ed6c4))



## [6.8.30](https://github.com/forcedotcom/telemetry/compare/6.8.29...6.8.30) (2026-06-18)


### Bug Fixes

* **deps:** bump @babel/core from 7.29.0 to 7.29.7 ([c796007](https://github.com/forcedotcom/telemetry/commit/c7960075109638c6efff65aacef9a366ae3b452a))



## [6.8.29](https://github.com/forcedotcom/telemetry/compare/6.8.28...6.8.29) (2026-06-18)


### Bug Fixes

* **deps:** bump markdown-it from 14.1.1 to 14.2.0 ([e2fc709](https://github.com/forcedotcom/telemetry/commit/e2fc709047353881d23be1445640559fd81a7511))



## [6.8.28](https://github.com/forcedotcom/telemetry/compare/6.8.27...6.8.28) (2026-06-13)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.31.0 to 8.31.1 ([3b332cd](https://github.com/forcedotcom/telemetry/commit/3b332cd99c964818d0b4ebf5a757971a5ff37f57))



## [6.8.27](https://github.com/forcedotcom/telemetry/compare/6.8.26...6.8.27) (2026-05-23)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.30.1 to 8.31.0 ([32b8a34](https://github.com/forcedotcom/telemetry/commit/32b8a3482d6bcbef7a41838d09c40f636341ef54))



## [6.8.26](https://github.com/forcedotcom/telemetry/compare/6.8.25...6.8.26) (2026-05-16)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.29.0 to 8.30.1 ([f243980](https://github.com/forcedotcom/telemetry/commit/f2439805cf3b3bc082350266cee0725c0131c432))



## [6.8.25](https://github.com/forcedotcom/telemetry/compare/6.8.24...6.8.25) (2026-05-13)


### Bug Fixes

* **deps:** bump @protobufjs/utf8 from 1.1.0 to 1.1.1 ([c70b0c5](https://github.com/forcedotcom/telemetry/commit/c70b0c55ec95a50d6b3efa288d36636f7c6d7f5d))



## [6.8.24](https://github.com/forcedotcom/telemetry/compare/6.8.23...6.8.24) (2026-05-09)


### Bug Fixes

* **deps:** bump fast-uri from 3.1.0 to 3.1.2 ([5a91c20](https://github.com/forcedotcom/telemetry/commit/5a91c20d0dbe9ee4a888ba40a804b7a4c62f908c))



## [6.8.23](https://github.com/forcedotcom/telemetry/compare/6.8.22...6.8.23) (2026-05-07)


### Bug Fixes

* **deps:** bump basic-ftp from 5.3.0 to 5.3.1 ([5c68a32](https://github.com/forcedotcom/telemetry/commit/5c68a32dd57a265280d2a658bce20e81d50648de))



## [6.8.22](https://github.com/forcedotcom/telemetry/compare/6.8.21...6.8.22) (2026-05-07)


### Bug Fixes

* **deps:** bump ip-address from 10.1.0 to 10.2.0 ([9e7de79](https://github.com/forcedotcom/telemetry/commit/9e7de7964bf6eba84f9596188e130944829296b4))



## [6.8.21](https://github.com/forcedotcom/telemetry/compare/6.8.20...6.8.21) (2026-05-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.28.4 to 8.29.0 ([94e4c06](https://github.com/forcedotcom/telemetry/commit/94e4c06233647a6edd594fe61a0994659e2c75db))



## [6.8.20](https://github.com/forcedotcom/telemetry/compare/6.8.19...6.8.20) (2026-05-02)


### Bug Fixes

* **deps:** bump o11y_schema from 260.63.0 to 260.65.0 ([122171f](https://github.com/forcedotcom/telemetry/commit/122171f25b6ddb0d21b25c4b53d81526e62a7e01))



## [6.8.19](https://github.com/forcedotcom/telemetry/compare/6.8.18...6.8.19) (2026-04-30)


### Bug Fixes

* bump olly-reporter ([2aa7f8f](https://github.com/forcedotcom/telemetry/commit/2aa7f8f19625d32cf41bccafd29ec97ca11b8f98))



## [6.8.18](https://github.com/forcedotcom/telemetry/compare/6.8.17...6.8.18) (2026-04-25)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.28.3 to 8.28.4 ([7c9a424](https://github.com/forcedotcom/telemetry/commit/7c9a4246cab0e96e275e4193a065bedc6c79de64))



## [6.8.17](https://github.com/forcedotcom/telemetry/compare/6.8.16...6.8.17) (2026-04-23)


### Bug Fixes

* bump o11y-reporter ([0069e85](https://github.com/forcedotcom/telemetry/commit/0069e851cbce94f0b150d9faadc8d5fa958d5378))



## [6.8.16](https://github.com/forcedotcom/telemetry/compare/6.8.15...6.8.16) (2026-04-18)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.28.1 to 8.28.3 ([56a852a](https://github.com/forcedotcom/telemetry/commit/56a852a16399e2d446338cc7ffc703e372303c2e))



## [6.8.15](https://github.com/forcedotcom/telemetry/compare/6.8.14...6.8.15) (2026-04-18)


### Bug Fixes

* **deps:** bump o11y_schema from 260.61.0 to 260.63.0 ([b808a21](https://github.com/forcedotcom/telemetry/commit/b808a21a29b902a14cc6a3f3aac63edf099157dd))



## [6.8.14](https://github.com/forcedotcom/telemetry/compare/6.8.13...6.8.14) (2026-04-17)


### Bug Fixes

* **deps:** bump basic-ftp from 5.2.2 to 5.3.0 ([cbb82b5](https://github.com/forcedotcom/telemetry/commit/cbb82b58e8ed489ff7bba5517fc63f0d3d272f02))



## [6.8.13](https://github.com/forcedotcom/telemetry/compare/6.8.12...6.8.13) (2026-04-11)


### Bug Fixes

* **deps:** bump o11y_schema from 260.58.0 to 260.61.0 ([11fa65e](https://github.com/forcedotcom/telemetry/commit/11fa65e7b524168868701bee23130be7f30ca476))



## [6.8.12](https://github.com/forcedotcom/telemetry/compare/6.8.11...6.8.12) (2026-04-11)


### Bug Fixes

* **deps:** bump basic-ftp from 5.2.1 to 5.2.2 ([ea5c6ad](https://github.com/forcedotcom/telemetry/commit/ea5c6ad958a9e6f2f5e9c5b2148ad1c8bd54369b))



## [6.8.11](https://github.com/forcedotcom/telemetry/compare/6.8.10...6.8.11) (2026-04-09)


### Bug Fixes

* **deps:** bump basic-ftp from 5.2.0 to 5.2.1 ([d8fe32b](https://github.com/forcedotcom/telemetry/commit/d8fe32b2e0e66c06215601345f0bd3baa27f72ef))



## [6.8.10](https://github.com/forcedotcom/telemetry/compare/6.8.9...6.8.10) (2026-04-04)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.27.1 to 8.28.1 ([4ab5f52](https://github.com/forcedotcom/telemetry/commit/4ab5f5216deea0744f77c1704d4da0063c9f8cf4))



## [6.8.9](https://github.com/forcedotcom/telemetry/compare/6.8.8...6.8.9) (2026-04-04)


### Bug Fixes

* **deps:** bump lodash from 4.17.23 to 4.18.1 ([8621d74](https://github.com/forcedotcom/telemetry/commit/8621d7498babd576d68fbbe153fd1ea3472b4699))



## [6.8.8](https://github.com/forcedotcom/telemetry/compare/6.8.7...6.8.8) (2026-04-04)


### Bug Fixes

* **deps:** bump o11y_schema from 260.52.0 to 260.58.0 ([1a7a314](https://github.com/forcedotcom/telemetry/commit/1a7a314f14bb6001e090585a2ab623edc18d49d3))



## [6.8.7](https://github.com/forcedotcom/telemetry/compare/6.8.6...6.8.7) (2026-03-28)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.2.4 to 3.2.6 ([0345823](https://github.com/forcedotcom/telemetry/commit/0345823ac09a0d703405ef7d79f734dcfe6be7e5))



## [6.8.6](https://github.com/forcedotcom/telemetry/compare/6.8.5...6.8.6) (2026-03-21)


### Bug Fixes

* **deps:** bump flatted from 3.3.3 to 3.4.2 ([f4dabbb](https://github.com/forcedotcom/telemetry/commit/f4dabbb4a6b5d673aa426ae20992ab662c8fdbf5))



## [6.8.5](https://github.com/forcedotcom/telemetry/compare/6.8.4...6.8.5) (2026-03-21)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.27.0 to 8.27.1 ([72e4cf3](https://github.com/forcedotcom/telemetry/commit/72e4cf39cfbe0479c1c104ad800361c1a7006372))



## [6.8.4](https://github.com/forcedotcom/telemetry/compare/6.8.3...6.8.4) (2026-03-14)


### Bug Fixes

* **deps:** bump @salesforce/o11y-reporter from 1.8.1 to 1.8.2 ([9dc6719](https://github.com/forcedotcom/telemetry/commit/9dc6719ad9b74c45c7ec2ef776e6f6e271d49819))



## [6.8.3](https://github.com/forcedotcom/telemetry/compare/6.8.2...6.8.3) (2026-03-14)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.26.3 to 8.27.0 ([168c044](https://github.com/forcedotcom/telemetry/commit/168c044da00164771f0bab376a4272ae861846fc))



## [6.8.2](https://github.com/forcedotcom/telemetry/compare/6.8.1...6.8.2) (2026-03-14)


### Bug Fixes

* **deps:** bump o11y_schema from 260.50.0 to 260.52.0 ([57b0c6b](https://github.com/forcedotcom/telemetry/commit/57b0c6b6b04924e4944df7dc7c027376d5b48038))



## [6.8.1](https://github.com/forcedotcom/telemetry/compare/6.8.0...6.8.1) (2026-03-07)


### Bug Fixes

* **deps:** bump o11y_schema from 260.47.0 to 260.50.0 ([11a0617](https://github.com/forcedotcom/telemetry/commit/11a061763372a25b3e8852b9a31cfab10a85c027))



# [6.8.0](https://github.com/forcedotcom/telemetry/compare/6.7.3...6.8.0) (2026-03-04)


### Features

* add O11yReporter.stop() and TelemetryReporter.stopAsync() for O11y batching cleanup ([7dd9fa7](https://github.com/forcedotcom/telemetry/commit/7dd9fa7666c5df29baf9b9cca26bdadb3a8de2d7))



## [6.7.3](https://github.com/forcedotcom/telemetry/compare/6.7.2...6.7.3) (2026-02-28)


### Bug Fixes

* **deps:** bump o11y_schema from 260.46.0 to 260.47.0 ([495ea6d](https://github.com/forcedotcom/telemetry/commit/495ea6d92bd92ab1be823e447f0dccf289f4e9d9))



## [6.7.2](https://github.com/forcedotcom/telemetry/compare/6.7.1...6.7.2) (2026-02-28)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.26.2 to 8.26.3 ([d71ab47](https://github.com/forcedotcom/telemetry/commit/d71ab4798e982baa40d4b4cca13bf1d6e3a8d76a))



## [6.7.1](https://github.com/forcedotcom/telemetry/compare/6.7.0...6.7.1) (2026-02-25)


### Bug Fixes

* @W-21347563 - load o11y_schema/sf_pdp via dynamic import() to avoid ERR_REQUIRE_ESM in CJS ([92e1289](https://github.com/forcedotcom/telemetry/commit/92e1289f215d7fd006a81d57d02a8649cabb344f))
* ensure o11y_schema/sf_pdp declaration is visible to test tsconfig ([e170085](https://github.com/forcedotcom/telemetry/commit/e170085c26822d4493b7f9d294f9014e4a1341b1))



# [6.7.0](https://github.com/forcedotcom/telemetry/compare/6.6.7...6.7.0) (2026-02-23)


### Features

* create O11yReporter with org connection for accurate PFT data ([f70846b](https://github.com/forcedotcom/telemetry/commit/f70846be4eb792884198001afe1a1860a970feb0))



## [6.6.7](https://github.com/forcedotcom/telemetry/compare/6.6.6...6.6.7) (2026-02-21)


### Bug Fixes

* **deps:** bump o11y_schema from 260.44.0 to 260.46.0 ([35395de](https://github.com/forcedotcom/telemetry/commit/35395de8bf29e7fc07f86022e9da4c8bb88d8f6d))



## [6.6.6](https://github.com/forcedotcom/telemetry/compare/6.6.5...6.6.6) (2026-02-21)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.26.0 to 8.26.2 ([a42ded8](https://github.com/forcedotcom/telemetry/commit/a42ded8ae7b90fee3274032a740f80d6b07208d3))



## [6.6.5](https://github.com/forcedotcom/telemetry/compare/6.6.4...6.6.5) (2026-02-21)


### Bug Fixes

* **deps:** bump @salesforce/o11y-reporter from 1.7.4 to 1.8.1 ([89309b4](https://github.com/forcedotcom/telemetry/commit/89309b44e9485614a6fd1d4e375e31b0ecf8a7c5))



## [6.6.4](https://github.com/forcedotcom/telemetry/compare/6.6.3...6.6.4) (2026-02-14)


### Bug Fixes

* **deps:** bump o11y_schema from 260.41.0 to 260.44.0 ([b42b18e](https://github.com/forcedotcom/telemetry/commit/b42b18e39c166982a17fde2f6274c623e064541e))



## [6.6.3](https://github.com/forcedotcom/telemetry/compare/6.6.2...6.6.3) (2026-02-14)


### Bug Fixes

* **deps:** bump @salesforce/o11y-reporter from 1.7.3 to 1.7.4 ([c4c6eaf](https://github.com/forcedotcom/telemetry/commit/c4c6eaf620f9ade087201284040986f7522fe185))



## [6.6.2](https://github.com/forcedotcom/telemetry/compare/6.6.1...6.6.2) (2026-02-14)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.25.1 to 8.26.0 ([222c71c](https://github.com/forcedotcom/telemetry/commit/222c71c1ddca059d9740ecb5ee44d1f5babea27f))



## [6.6.1](https://github.com/forcedotcom/telemetry/compare/6.6.0...6.6.1) (2026-02-10)


### Bug Fixes

* @W-21215399 - send only caller attributes in sendTelemetryEventWithSchema ([c97a034](https://github.com/forcedotcom/telemetry/commit/c97a034836425ae99dc698843e7a39c4321b9794))



# [6.6.0](https://github.com/forcedotcom/telemetry/compare/6.5.2...6.6.0) (2026-02-08)


### Bug Fixes

* export PdpEvent ([29a20a6](https://github.com/forcedotcom/telemetry/commit/29a20a6a58924b0f433c01fc532c380b62ab0bd0))


### Features

* updates for sending pdpEvents ([6ed1a2f](https://github.com/forcedotcom/telemetry/commit/6ed1a2f8d945a05fb2745bf903c862d556c45e98))



## [6.5.2](https://github.com/forcedotcom/telemetry/compare/6.5.1...6.5.2) (2026-02-07)


### Bug Fixes

* **deps:** bump @salesforce/o11y-reporter from 1.7.0 to 1.7.3 ([a87a0ff](https://github.com/forcedotcom/telemetry/commit/a87a0ffd1d5ae8e6813d9be53c52deaeffa9a701))



## [6.5.1](https://github.com/forcedotcom/telemetry/compare/6.5.0...6.5.1) (2026-02-07)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.25.0 to 8.25.1 ([c0bc3e5](https://github.com/forcedotcom/telemetry/commit/c0bc3e5984f07e3b142d4fa8285fd5bb5001934b))



# [6.5.0](https://github.com/forcedotcom/telemetry/compare/6.4.8...6.5.0) (2026-01-29)


### Features

* @W-21083864 - Add sendTelemetryEventWithSchema, remove o11ySchema from config ([a73dcd4](https://github.com/forcedotcom/telemetry/commit/a73dcd4099cfed5f3d1b9634ba6dfb67e1023050))



## [6.4.8](https://github.com/forcedotcom/telemetry/compare/6.4.7...6.4.8) (2026-01-24)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.24.3 to 8.25.0 ([2f84512](https://github.com/forcedotcom/telemetry/commit/2f84512e6ae608a7f8286eeb9bc620bcff3c9ef0))



## [6.4.7](https://github.com/forcedotcom/telemetry/compare/6.4.6...6.4.7) (2026-01-22)


### Bug Fixes

* **deps:** bump lodash from 4.17.21 to 4.17.23 ([579fdd3](https://github.com/forcedotcom/telemetry/commit/579fdd3399472b8ef8cc6242dea0a9e0d218a9e5))



## [6.4.6](https://github.com/forcedotcom/telemetry/compare/6.4.5...6.4.6) (2026-01-17)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.24.0 to 8.24.3 ([cf31dea](https://github.com/forcedotcom/telemetry/commit/cf31deac67f37fad48b7ab799404c88b987f3cc2))



## [6.4.5](https://github.com/forcedotcom/telemetry/compare/6.4.4...6.4.5) (2026-01-06)


### Bug Fixes

* @W-20729503 - correct file headers to pass lint checks ([#464](https://github.com/forcedotcom/telemetry/issues/464)) ([63cdaa7](https://github.com/forcedotcom/telemetry/commit/63cdaa741fc42494d0bf6d1b2e26885e6df60368))



## [6.4.4](https://github.com/forcedotcom/telemetry/compare/6.4.3...6.4.4) (2026-01-05)


### Bug Fixes

* @W-20729503 - update o11y-reporter to 1.7.0 ([#462](https://github.com/forcedotcom/telemetry/issues/462)) ([e639d68](https://github.com/forcedotcom/telemetry/commit/e639d68a0d607544fd472a3a7cffa59b0c4abb16))



## [6.4.3](https://github.com/forcedotcom/telemetry/compare/6.4.2...6.4.3) (2025-12-06)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.23.4 to 8.24.0 ([f9cbd12](https://github.com/forcedotcom/telemetry/commit/f9cbd12ff2d061c7cab3fce95688712d8e53c23e))



## [6.4.2](https://github.com/forcedotcom/telemetry/compare/6.4.1...6.4.2) (2025-12-05)


### Bug Fixes

* **deps:** bump jws from 3.2.2 to 3.2.3 ([4b51dab](https://github.com/forcedotcom/telemetry/commit/4b51dab370fbada710b86282bc04845565a2fff2))



## [6.4.1](https://github.com/forcedotcom/telemetry/compare/6.4.0...6.4.1) (2025-12-02)


### Bug Fixes

* **deps:** bump mdast-util-to-hast from 13.2.0 to 13.2.1 ([537863c](https://github.com/forcedotcom/telemetry/commit/537863c4dcc7c432b1b09b7f0b674fa1afd1a62e))



# [6.4.0](https://github.com/forcedotcom/telemetry/compare/6.3.1...6.4.0) (2025-12-02)


### Bug Fixes

* restore package.json scripts and remove formatting-only file changes ([437cf7e](https://github.com/forcedotcom/telemetry/commit/437cf7e8d4d86e66e29700a96672fc736facab4e))
* update o11yReporter tests to use forceFlush instead of upload ([5b6b9d5](https://github.com/forcedotcom/telemetry/commit/5b6b9d5c7ec79b0971b4f5dd35367038415be6d8))


### Features

* @W-20318377 add telemetry batching and flush mechanism ([9446251](https://github.com/forcedotcom/telemetry/commit/94462517281fafccd539382ba52396ffcb9f2043))



## [6.3.1](https://github.com/forcedotcom/telemetry/compare/6.3.0...6.3.1) (2025-11-29)


### Bug Fixes

* **deps:** bump @salesforce/o11y-reporter from 1.4.0 to 1.6.0 ([c7e48b7](https://github.com/forcedotcom/telemetry/commit/c7e48b749461dc2eae4f36652bad6312255c0aeb))



# [6.3.0](https://github.com/forcedotcom/telemetry/compare/6.2.13...6.3.0) (2025-11-11)


### Bug Fixes

* @W-19967974 Enforce basic structure for O11ySchema type as Record<string, unknown> ([47c91a7](https://github.com/forcedotcom/telemetry/commit/47c91a730d76b7f94697cb25972088679cc81a9e))
* @W-19967974 fix event name expectation in sendTelemetryException test ([dc86f18](https://github.com/forcedotcom/telemetry/commit/dc86f186b3c8fc3501a137c355287952a2d15cf4))


### Features

* @W-19967974 add consumer-provided schema support for o11y-reporter ([318138d](https://github.com/forcedotcom/telemetry/commit/318138d54e557a87a225930e5e96e2440cebb2bd))



## [6.2.13](https://github.com/forcedotcom/telemetry/compare/6.2.12...6.2.13) (2025-11-01)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.23.3 to 8.23.4 ([1c3ef59](https://github.com/forcedotcom/telemetry/commit/1c3ef59210265c2e38606f079562676e98836e98))



## [6.2.12](https://github.com/forcedotcom/telemetry/compare/6.2.11...6.2.12) (2025-10-25)


### Bug Fixes

* **deps:** bump @salesforce/o11y-reporter from 1.3.3 to 1.3.4 ([4f9e21e](https://github.com/forcedotcom/telemetry/commit/4f9e21ef508e309557b0ed54cbf9d7daf2309cf6))



## [6.2.11](https://github.com/forcedotcom/telemetry/compare/6.2.10...6.2.11) (2025-10-25)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.23.2 to 8.23.3 ([bb4aed1](https://github.com/forcedotcom/telemetry/commit/bb4aed156455807861da58e5796867ab9f5747ea))



## [6.2.10](https://github.com/forcedotcom/telemetry/compare/6.2.9...6.2.10) (2025-10-11)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.23.1 to 8.23.2 ([a72294a](https://github.com/forcedotcom/telemetry/commit/a72294aec8d8db8511e5b96ee32c13b9cb839d4e))



## [6.2.9](https://github.com/forcedotcom/telemetry/compare/6.2.8...6.2.9) (2025-09-12)


### Bug Fixes

* bump @salesforce/o11y-reporter to 1.3.3 ([#450](https://github.com/forcedotcom/telemetry/issues/450)) ([407ec81](https://github.com/forcedotcom/telemetry/commit/407ec819a85664467c6c1d2f15e6356d10e02b95))



## [6.2.8](https://github.com/forcedotcom/telemetry/compare/6.2.7...6.2.8) (2025-09-06)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.2.3 to 3.2.4 ([ad4e516](https://github.com/forcedotcom/telemetry/commit/ad4e516306e94785a5392de84f8a50875b44ef9c))



## [6.2.7](https://github.com/forcedotcom/telemetry/compare/6.2.6...6.2.7) (2025-09-06)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.22.0 to 8.23.0 ([3327c72](https://github.com/forcedotcom/telemetry/commit/3327c724a585d4c2933e97f08f8c1e8efb9e5c27))



## [6.2.6](https://github.com/forcedotcom/telemetry/compare/6.2.5...6.2.6) (2025-08-30)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.21.2 to 8.22.0 ([65221b6](https://github.com/forcedotcom/telemetry/commit/65221b65107db6906c182f1fa1cbcdeff5ba93e9))



## [6.2.5](https://github.com/forcedotcom/telemetry/compare/6.2.4...6.2.5) (2025-08-29)


### Bug Fixes

* oss compliance ([b459dd2](https://github.com/forcedotcom/telemetry/commit/b459dd2e81b10cd16d03af7fad8238159893bbca))



## [6.2.4](https://github.com/forcedotcom/telemetry/compare/6.2.3...6.2.4) (2025-08-23)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.19.1 to 8.21.2 ([d5588a4](https://github.com/forcedotcom/telemetry/commit/d5588a473de2facb432c90fa708099a4f682b72f))



## [6.2.3](https://github.com/forcedotcom/telemetry/compare/6.2.2...6.2.3) (2025-08-16)


### Bug Fixes

* **deps:** bump @salesforce/o11y-reporter from 1.3.0 to 1.3.2 ([7e1ed2e](https://github.com/forcedotcom/telemetry/commit/7e1ed2eccabed42b114fd500f89f6a372a34a5c8))



## [6.2.2](https://github.com/forcedotcom/telemetry/compare/6.2.1...6.2.2) (2025-08-16)


### Bug Fixes

* **deps:** bump applicationinsights from 2.9.7 to 2.9.8 ([4e7229b](https://github.com/forcedotcom/telemetry/commit/4e7229ba0e295bc2575ed0577381ea26e3444b68))



## [6.2.1](https://github.com/forcedotcom/telemetry/compare/6.2.0...6.2.1) (2025-08-15)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.8.0 to 8.9.0 ([0cdb2a7](https://github.com/forcedotcom/telemetry/commit/0cdb2a78b7b085179412d2fa027e423c07ffe74f))



# [6.2.0](https://github.com/forcedotcom/telemetry/compare/6.1.1...6.2.0) (2025-07-30)


### Bug Fixes

* bump the version of o11y-reporter to 1.3.0 to support node version 24 in telemetry ([490609d](https://github.com/forcedotcom/telemetry/commit/490609ded727476e0ace37e409675807ba821c66))
* resolve TypeScript linting error in appInsights test ([dd7c2f3](https://github.com/forcedotcom/telemetry/commit/dd7c2f3213c2363ce0032017faa80f17549fbb54))
* resolve TypeScript syntax error in appInsights test ([06aaf65](https://github.com/forcedotcom/telemetry/commit/06aaf651d812c579d3d1329a61718f16f3871427))
* trigger Pull Request CI pipeline ([04271a8](https://github.com/forcedotcom/telemetry/commit/04271a87b507f4ea18e239172008976adc91dbaf))
* update o11y-reporter to version 1.2.0 ([a087e24](https://github.com/forcedotcom/telemetry/commit/a087e242216d238995a5a7ab1fa17020c4dc0593))


### Features

* add auto-default invalid key for O11y-only telemetry and update README ([bda9324](https://github.com/forcedotcom/telemetry/commit/bda932406522c77fe174b194e4f315139bad2001))
* improve O11y-only telemetry with cleaner AppInsights handling ([b5207e5](https://github.com/forcedotcom/telemetry/commit/b5207e53e8b59461ed8b780666a7db625a4be89a))



## [6.1.1](https://github.com/forcedotcom/telemetry/compare/6.1.0...6.1.1) (2025-07-28)


### Bug Fixes

* trigger release ([0018fb3](https://github.com/forcedotcom/telemetry/commit/0018fb3d29dda900f92c3034a73875596f0096cf))



# [6.1.0](https://github.com/forcedotcom/telemetry/compare/6.0.39...6.1.0) (2025-07-25)


### Bug Fixes

* @W-19094657 - fix failing test in appInsights.test.ts ([b27241c](https://github.com/forcedotcom/telemetry/commit/b27241ccdd5ca976034f863c84dcfb34500acf5e))
* @W-19094657 - make appInsights test cross-platform compatible ([7bbaa17](https://github.com/forcedotcom/telemetry/commit/7bbaa17c5c222d12dd3f4e34752aa3bafaacac24))
* @W-19094657 - resolve lint issues in o11yReporter.test.ts ([3affd36](https://github.com/forcedotcom/telemetry/commit/3affd365244da81bffa559bc2cd257a8f9556ed2))
* @W-19094657 - use non-conflicting test value in appInsights test ([c7363c9](https://github.com/forcedotcom/telemetry/commit/c7363c921b19c07e0bc2fc7f6b26ded4014f28a9))


### Features

* @W-19094657 - enhance telemetry to add support to report to o11y ([4b9448c](https://github.com/forcedotcom/telemetry/commit/4b9448c42db6e37b79acbf1e8fcf223f1d543dec))



## [6.0.39](https://github.com/forcedotcom/telemetry/compare/6.0.38...6.0.39) (2024-12-07)


### Bug Fixes

* **deps:** bump proxy-agent from 6.4.0 to 6.5.0 ([e56a4e5](https://github.com/forcedotcom/telemetry/commit/e56a4e5faf82dde654811266017f71f9aeb48461))



## [6.0.38](https://github.com/forcedotcom/telemetry/compare/6.0.37...6.0.38) (2024-11-16)


### Bug Fixes

* **deps:** bump cross-spawn from 7.0.3 to 7.0.5 ([65cd053](https://github.com/forcedotcom/telemetry/commit/65cd053fb43ca7054ebab640ddd32cfa0af4dc4f))



## [6.0.37](https://github.com/forcedotcom/telemetry/compare/6.0.36...6.0.37) (2024-11-16)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.6.4 to 8.8.0 ([074bd30](https://github.com/forcedotcom/telemetry/commit/074bd30dc027c527a4ac9aa8f2d450d4966eb634))



## [6.0.36](https://github.com/forcedotcom/telemetry/compare/6.0.35...6.0.36) (2024-11-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.6.3 to 8.6.4 ([82dd280](https://github.com/forcedotcom/telemetry/commit/82dd28018c11307554d1e5e5676ad7f3015e5584))



## [6.0.35](https://github.com/forcedotcom/telemetry/compare/6.0.34...6.0.35) (2024-10-30)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.6.2 to 8.6.3 ([7e4e632](https://github.com/forcedotcom/telemetry/commit/7e4e632e7d9591df719fcca03c0d2900f1f6e3e2))



## [6.0.34](https://github.com/forcedotcom/telemetry/compare/6.0.33...6.0.34) (2024-10-12)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.6.1 to 8.6.2 ([6dbcac8](https://github.com/forcedotcom/telemetry/commit/6dbcac81913c2b5273ac190c3f61b6950548a16c))



## [6.0.33](https://github.com/forcedotcom/telemetry/compare/6.0.32...6.0.33) (2024-09-28)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.5.7 to 8.6.1 ([5532985](https://github.com/forcedotcom/telemetry/commit/55329856ac95cd9a3931d5a7634a61e3c5a2045f))



## [6.0.32](https://github.com/forcedotcom/telemetry/compare/6.0.31...6.0.32) (2024-09-14)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.2.2 to 3.2.3 ([e316867](https://github.com/forcedotcom/telemetry/commit/e316867dfd559192b99fb49cb83cabccbec4ce72))



## [6.0.31](https://github.com/forcedotcom/telemetry/compare/6.0.30...6.0.31) (2024-09-14)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.5.4 to 8.5.7 ([622abd4](https://github.com/forcedotcom/telemetry/commit/622abd4e14c1885523e338f157f12860ee3e6728))



## [6.0.30](https://github.com/forcedotcom/telemetry/compare/6.0.29...6.0.30) (2024-09-12)


### Bug Fixes

* **deps:** bump path-to-regexp from 1.8.0 to 1.9.0 ([75d9e6a](https://github.com/forcedotcom/telemetry/commit/75d9e6a81cadb4309e8bd0c7c8df546caba75e36))



## [6.0.29](https://github.com/forcedotcom/telemetry/compare/6.0.28...6.0.29) (2024-09-07)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.5.1 to 8.5.4 ([1401353](https://github.com/forcedotcom/telemetry/commit/1401353e21ebe80c04e179b37d1d2bf817131b71))



## [6.0.28](https://github.com/forcedotcom/telemetry/compare/6.0.27...6.0.28) (2024-08-31)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.4.0 to 8.5.1 ([4e336cf](https://github.com/forcedotcom/telemetry/commit/4e336cfdafa5b1a2d0aae52d423b1eac61c98c93))



## [6.0.27](https://github.com/forcedotcom/telemetry/compare/6.0.26...6.0.27) (2024-08-31)


### Bug Fixes

* **deps:** bump micromatch from 4.0.5 to 4.0.8 ([4c03e97](https://github.com/forcedotcom/telemetry/commit/4c03e97bd1288c61e5b129db4ff6412e8b8f5bf4))



## [6.0.26](https://github.com/forcedotcom/telemetry/compare/6.0.25...6.0.26) (2024-08-31)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.2.1 to 3.2.2 ([ff9dd66](https://github.com/forcedotcom/telemetry/commit/ff9dd669aafc0579262520af2f61a9d894a5b7ed))



## [6.0.25](https://github.com/forcedotcom/telemetry/compare/6.0.24...6.0.25) (2024-08-17)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.3.0 to 8.4.0 ([e76f081](https://github.com/forcedotcom/telemetry/commit/e76f0813738756cf07a79e601aff058d2bec7e3d))



## [6.0.24](https://github.com/forcedotcom/telemetry/compare/6.0.23...6.0.24) (2024-08-17)


### Bug Fixes

* **deps:** bump applicationinsights from 2.9.5 to 2.9.6 ([7ac72b5](https://github.com/forcedotcom/telemetry/commit/7ac72b502875e888130f77ff8de9bf2454c750f5))



## [6.0.23](https://github.com/forcedotcom/telemetry/compare/6.0.22...6.0.23) (2024-08-10)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.2.8 to 8.3.0 ([9ec2663](https://github.com/forcedotcom/telemetry/commit/9ec2663db9a26926838b905b33f7c94cbfda668b))



## [6.0.22](https://github.com/forcedotcom/telemetry/compare/6.0.21...6.0.22) (2024-08-10)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.2.0 to 3.2.1 ([ec77afa](https://github.com/forcedotcom/telemetry/commit/ec77afa2f89945da22812e4a78348ffb2a566138))



## [6.0.21](https://github.com/forcedotcom/telemetry/compare/6.0.20...6.0.21) (2024-08-03)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.1.6 to 3.2.0 ([e810903](https://github.com/forcedotcom/telemetry/commit/e810903abf14d3943e86fbce9ab154fc6c43e1e2))



## [6.0.20](https://github.com/forcedotcom/telemetry/compare/6.0.19...6.0.20) (2024-08-03)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.2.3 to 8.2.8 ([3553e98](https://github.com/forcedotcom/telemetry/commit/3553e9870f27f377bcbfe798305761cef5a1bc5f))



## [6.0.19](https://github.com/forcedotcom/telemetry/compare/6.0.18...6.0.19) (2024-07-27)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.2.1 to 8.2.3 ([e4f7e19](https://github.com/forcedotcom/telemetry/commit/e4f7e19c089680ce0414215797471da1b82f7e36))



## [6.0.18](https://github.com/forcedotcom/telemetry/compare/6.0.17...6.0.18) (2024-07-20)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.1.1 to 8.2.1 ([acb37af](https://github.com/forcedotcom/telemetry/commit/acb37afa6140e3a68b3209f8dc7d45ab81550551))



## [6.0.17](https://github.com/forcedotcom/telemetry/compare/6.0.16...6.0.17) (2024-07-06)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.1.0 to 8.1.1 ([b83f778](https://github.com/forcedotcom/telemetry/commit/b83f778eed6e67aea33812a61a931e4bc0857bc8))



## [6.0.16](https://github.com/forcedotcom/telemetry/compare/6.0.15...6.0.16) (2024-06-29)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.0.3 to 8.1.0 ([3ac20fa](https://github.com/forcedotcom/telemetry/commit/3ac20fa02728ef4ee5ebc677b220516727c9d85f))



## [6.0.15](https://github.com/forcedotcom/telemetry/compare/6.0.14...6.0.15) (2024-06-22)


### Bug Fixes

* **deps:** bump @salesforce/core from 8.0.1 to 8.0.3 ([08314de](https://github.com/forcedotcom/telemetry/commit/08314dec4c4cc32c38c981ce86379869542d33d4))



## [6.0.14](https://github.com/forcedotcom/telemetry/compare/6.0.13...6.0.14) (2024-06-19)



## [6.0.13](https://github.com/forcedotcom/telemetry/compare/6.0.12...6.0.13) (2024-06-15)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.1.2 to 3.1.4 ([765245d](https://github.com/forcedotcom/telemetry/commit/765245d8e0403871a25a8bcd63f38a563c4955a1))



## [6.0.12](https://github.com/forcedotcom/telemetry/compare/6.0.11...6.0.12) (2024-06-15)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.12 to 7.4.1 ([8d310e1](https://github.com/forcedotcom/telemetry/commit/8d310e117dc34b88daac85439265d3108102b024))



## [6.0.11](https://github.com/forcedotcom/telemetry/compare/6.0.10...6.0.11) (2024-06-13)


### Bug Fixes

* **deps:** bump braces from 3.0.2 to 3.0.3 ([c5f3a6b](https://github.com/forcedotcom/telemetry/commit/c5f3a6bb739de3590da9bd52c357b1bff8f4f86f))



## [6.0.10](https://github.com/forcedotcom/telemetry/compare/6.0.9...6.0.10) (2024-06-08)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.9 to 7.3.12 ([75aee3a](https://github.com/forcedotcom/telemetry/commit/75aee3a748a5a21ee4121acae1c18a4df2df8804))



## [6.0.9](https://github.com/forcedotcom/telemetry/compare/6.0.8...6.0.9) (2024-05-25)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.1.1 to 3.1.2 ([fa7940a](https://github.com/forcedotcom/telemetry/commit/fa7940a34cd1d2eb341fa8b0ab9b40aa98b335e4))



## [6.0.8](https://github.com/forcedotcom/telemetry/compare/6.0.7...6.0.8) (2024-05-25)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.8 to 7.3.9 ([992bbe5](https://github.com/forcedotcom/telemetry/commit/992bbe58221dd66897e2976ac7ff7e9bcff8df33))



## [6.0.7](https://github.com/forcedotcom/telemetry/compare/6.0.6...6.0.7) (2024-05-18)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.5 to 7.3.8 ([8d7ff3e](https://github.com/forcedotcom/telemetry/commit/8d7ff3e63ba757df40b1efc0993eab4cf64f5848))



## [6.0.6](https://github.com/forcedotcom/telemetry/compare/6.0.5...6.0.6) (2024-05-11)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.3 to 7.3.5 ([f34472b](https://github.com/forcedotcom/telemetry/commit/f34472b17de186b29fefce2084679fcc9500e72a))



## [6.0.5](https://github.com/forcedotcom/telemetry/compare/6.0.4...6.0.5) (2024-05-04)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.1 to 7.3.3 ([007c2a5](https://github.com/forcedotcom/telemetry/commit/007c2a58d40f5214f763d2aa19d445983cd170ee))



## [6.0.4](https://github.com/forcedotcom/telemetry/compare/6.0.3...6.0.4) (2024-04-27)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.3.0 to 7.3.1 ([339f285](https://github.com/forcedotcom/telemetry/commit/339f285c229fccb6cda368e1556e8e104c218793))



## [6.0.3](https://github.com/forcedotcom/telemetry/compare/6.0.2...6.0.3) (2024-04-20)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.2.0 to 7.3.0 ([a4e9294](https://github.com/forcedotcom/telemetry/commit/a4e929453f1cd7b3cc598681fb91419a937cbaa3))



## [6.0.2](https://github.com/forcedotcom/telemetry/compare/6.0.1...6.0.2) (2024-04-20)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.1.0 to 3.1.1 ([ce54635](https://github.com/forcedotcom/telemetry/commit/ce546356c8a745f347c37794916da029bcdd76e1))



## [6.0.1](https://github.com/forcedotcom/telemetry/compare/6.0.0...6.0.1) (2024-04-13)


### Bug Fixes

* **deps:** bump @salesforce/core from 7.0.0 to 7.2.0 ([a2a6f01](https://github.com/forcedotcom/telemetry/commit/a2a6f01e7cbd82321250050e07138514aa3b7b3f))



# [6.0.0](https://github.com/forcedotcom/telemetry/compare/5.0.21...6.0.0) (2024-04-10)


* feat!: core7, node17 modules (#363) ([ed3569c](https://github.com/forcedotcom/telemetry/commit/ed3569ccbafa2fb58daa7706a682c271eb5b8a4d)), closes [#363](https://github.com/forcedotcom/telemetry/issues/363)


### BREAKING CHANGES

* core imports from top-level, core7



## [5.0.21](https://github.com/forcedotcom/telemetry/compare/5.0.20...5.0.21) (2024-04-06)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.7.3 to 6.7.6 ([08d6e83](https://github.com/forcedotcom/telemetry/commit/08d6e83a2dcf9e8a5e0ed814161cd48008f42d11))



## [5.0.20](https://github.com/forcedotcom/telemetry/compare/5.0.19...5.0.20) (2024-03-30)


### Bug Fixes

* **deps:** bump @salesforce/kit from 3.0.15 to 3.1.0 ([7fd9899](https://github.com/forcedotcom/telemetry/commit/7fd98993188071591083b7ab51e5aa8d911ec5c3))



## [5.0.19](https://github.com/forcedotcom/telemetry/compare/5.0.18...5.0.19) (2024-03-23)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.7.1 to 6.7.3 ([3825460](https://github.com/forcedotcom/telemetry/commit/3825460312ec98e0e9c29383c44537952bf51f92))



## [5.0.18](https://github.com/forcedotcom/telemetry/compare/5.0.17...5.0.18) (2024-03-16)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.7.0 to 6.7.1 ([434b644](https://github.com/forcedotcom/telemetry/commit/434b644c07af559655b7a74972a5a2033279e0d5))



## [5.0.17](https://github.com/forcedotcom/telemetry/compare/5.0.16...5.0.17) (2024-03-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.5.5 to 6.7.0 ([df85ba2](https://github.com/forcedotcom/telemetry/commit/df85ba2146735e7010fd90aa008e58a03134cc2d))



## [5.0.16](https://github.com/forcedotcom/telemetry/compare/5.0.15...5.0.16) (2024-03-02)


### Bug Fixes

* **deps:** bump applicationinsights from 2.9.4 to 2.9.5 ([7f74b10](https://github.com/forcedotcom/telemetry/commit/7f74b104a289f1fbd3ebd3ec4adf52484523bc56))



## [5.0.15](https://github.com/forcedotcom/telemetry/compare/5.0.14...5.0.15) (2024-02-24)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.5.3 to 6.5.5 ([9070c15](https://github.com/forcedotcom/telemetry/commit/9070c15a6d30272e8c17ba6c8d8c68a96121b508))



## [5.0.14](https://github.com/forcedotcom/telemetry/compare/5.0.13...5.0.14) (2024-02-21)


### Bug Fixes

* **deps:** bump ip from 1.1.8 to 1.1.9 ([9a5ea65](https://github.com/forcedotcom/telemetry/commit/9a5ea655c591a9a6e93930386c34eee41075aeeb))



## [5.0.13](https://github.com/forcedotcom/telemetry/compare/5.0.12...5.0.13) (2024-02-17)


### Bug Fixes

* **deps:** bump proxy-agent from 6.3.1 to 6.4.0 ([128c4b5](https://github.com/forcedotcom/telemetry/commit/128c4b5a6538102183d3ea2bfaec9d152402d00a))



## [5.0.12](https://github.com/forcedotcom/telemetry/compare/5.0.11...5.0.12) (2024-02-17)


### Bug Fixes

* **deps:** bump applicationinsights from 2.9.2 to 2.9.4 ([3b37a3b](https://github.com/forcedotcom/telemetry/commit/3b37a3b79630d4283a21176109007c5a091972dc))



## [5.0.11](https://github.com/forcedotcom/telemetry/compare/5.0.10...5.0.11) (2024-02-10)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.5.1 to 6.5.3 ([f77b43d](https://github.com/forcedotcom/telemetry/commit/f77b43d1b8cb6ab02fd0f8cdce465381e006f69d))



## [5.0.10](https://github.com/forcedotcom/telemetry/compare/5.0.9...5.0.10) (2024-01-27)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.4.7 to 6.5.1 ([c0597b9](https://github.com/forcedotcom/telemetry/commit/c0597b96888b083ac1ba41550374cb6d6932dec9))



## [5.0.9](https://github.com/forcedotcom/telemetry/compare/5.0.8...5.0.9) (2024-01-13)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.4.4 to 6.4.7 ([999dd22](https://github.com/forcedotcom/telemetry/commit/999dd22a8a7bd38d536b2de20454f993e41ecff1))



## [5.0.8](https://github.com/forcedotcom/telemetry/compare/5.0.7...5.0.8) (2024-01-13)


### Bug Fixes

* **deps:** bump applicationinsights from 2.9.1 to 2.9.2 ([8603157](https://github.com/forcedotcom/telemetry/commit/860315701c5d3da45bc2ccb6af9ad3623c4807b4))



## [5.0.7](https://github.com/forcedotcom/telemetry/compare/5.0.6...5.0.7) (2024-01-06)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.4.2 to 6.4.4 ([5448cd3](https://github.com/forcedotcom/telemetry/commit/5448cd38f7a35532d9a3ce70589f9376eb17fdcc))



## [5.0.6](https://github.com/forcedotcom/telemetry/compare/5.0.5...5.0.6) (2023-12-23)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.4.1 to 6.4.2 ([a67b455](https://github.com/forcedotcom/telemetry/commit/a67b4559249532f7d5b21cab9e466d8be60d822d))



## [5.0.5](https://github.com/forcedotcom/telemetry/compare/5.0.4...5.0.5) (2023-12-16)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.4.0 to 6.4.1 ([45661ef](https://github.com/forcedotcom/telemetry/commit/45661efe085be2addabe66d26693c7f8aee5f88a))



## [5.0.4](https://github.com/forcedotcom/telemetry/compare/5.0.3...5.0.4) (2023-12-09)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.2.2 to 6.4.0 ([3df617c](https://github.com/forcedotcom/telemetry/commit/3df617cd7fae95c8508673fbb678b4f3e8574671))



## [5.0.3](https://github.com/forcedotcom/telemetry/compare/5.0.2...5.0.3) (2023-12-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.2.0 to 6.2.2 ([090d046](https://github.com/forcedotcom/telemetry/commit/090d0469c703cd6b128ee4b63febd69e6a8c65f4))



## [5.0.2](https://github.com/forcedotcom/telemetry/compare/5.0.1...5.0.2) (2023-11-25)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.1.3 to 6.2.0 ([a174447](https://github.com/forcedotcom/telemetry/commit/a17444769c3f1a9882aaf9f4f473379c984c00a4))



## [5.0.1](https://github.com/forcedotcom/telemetry/compare/5.0.0...5.0.1) (2023-11-18)


### Bug Fixes

* **deps:** bump @salesforce/core from 6.1.0 to 6.1.3 ([11b8365](https://github.com/forcedotcom/telemetry/commit/11b83656aa8f8ba0f6bca45c2d17daa087490304))



# [5.0.0](https://github.com/forcedotcom/telemetry/compare/4.1.21...5.0.0) (2023-11-15)


* feat!: require node 18+, use core v6 ([c89cf78](https://github.com/forcedotcom/telemetry/commit/c89cf781ec4928eaa97df87d0e6bc5d37e9d9c1f))


### BREAKING CHANGES

* fix(deps)!: use sfdx-core v6
* feat!: require node 18+



## [4.1.21](https://github.com/forcedotcom/telemetry/compare/4.1.20...4.1.21) (2023-11-11)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.3.17 to 5.3.20 ([3b2be0b](https://github.com/forcedotcom/telemetry/commit/3b2be0be6db9efdbfa5d68805306de26743533e1))



## [4.1.20](https://github.com/forcedotcom/telemetry/compare/4.1.19...4.1.20) (2023-11-11)


### Bug Fixes

* **deps:** bump applicationinsights from 2.9.0 to 2.9.1 ([0e4dc69](https://github.com/forcedotcom/telemetry/commit/0e4dc697eb322369a204cca7aea48465405683ac))



## [4.1.19](https://github.com/forcedotcom/telemetry/compare/4.1.18...4.1.19) (2023-11-04)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.3.14 to 5.3.17 ([2e7f29c](https://github.com/forcedotcom/telemetry/commit/2e7f29c28888a85d67094ba4dd9542a24779d803))



## [4.1.18](https://github.com/forcedotcom/telemetry/compare/4.1.17...4.1.18) (2023-10-28)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.3.10 to 5.3.14 ([34cc34f](https://github.com/forcedotcom/telemetry/commit/34cc34f9567b9deba05ad1e602b817600e5e3fe3))



## [4.1.17](https://github.com/forcedotcom/telemetry/compare/4.1.16...4.1.17) (2023-10-22)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.3.9 to 5.3.10 ([e0c16d4](https://github.com/forcedotcom/telemetry/commit/e0c16d4f7af9325bee15eedb95a4cb29da2386e1))



## [4.1.16](https://github.com/forcedotcom/telemetry/compare/4.1.15...4.1.16) (2023-10-21)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 2.0.8 to 2.0.9 ([84061b2](https://github.com/forcedotcom/telemetry/commit/84061b243165ab23b6e59236975f08db03c7bdcb))



## [4.1.15](https://github.com/forcedotcom/telemetry/compare/4.1.14...4.1.15) (2023-10-18)


### Bug Fixes

* **deps:** bump @babel/traverse from 7.17.10 to 7.23.2 ([6abcdec](https://github.com/forcedotcom/telemetry/commit/6abcdecad8a588bb6cce7b4db3cf5b9fb38fc5a3))



## [4.1.14](https://github.com/forcedotcom/telemetry/compare/4.1.13...4.1.14) (2023-10-14)


### Bug Fixes

* **deps:** bump applicationinsights from 2.8.0 to 2.9.0 ([e0d106f](https://github.com/forcedotcom/telemetry/commit/e0d106fbc187e23be21c3b233b267b9f7d7b5102))



## [4.1.13](https://github.com/forcedotcom/telemetry/compare/4.1.12...4.1.13) (2023-10-14)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.3.5 to 5.3.9 ([728946c](https://github.com/forcedotcom/telemetry/commit/728946c56b3004a4435a57e05fa378bdc7159447))



## [4.1.12](https://github.com/forcedotcom/telemetry/compare/4.1.11...4.1.12) (2023-10-07)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.3.1 to 5.3.5 ([40b371c](https://github.com/forcedotcom/telemetry/commit/40b371c2072b564a62205fd5c8a1d5d57f3b88e1))



## [4.1.11](https://github.com/forcedotcom/telemetry/compare/4.1.10...4.1.11) (2023-10-01)


### Bug Fixes

* **deps:** bump applicationinsights from 2.7.3 to 2.8.0 ([f0a3954](https://github.com/forcedotcom/telemetry/commit/f0a395423721f2b354cbdb0c8c02cda93bdf0ba7))



## [4.1.10](https://github.com/forcedotcom/telemetry/compare/4.1.9...4.1.10) (2023-09-30)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 2.0.7 to 2.0.8 ([f8e9424](https://github.com/forcedotcom/telemetry/commit/f8e9424c9f6e575f2fac7e757a196a7c3f542c9a))



## [4.1.9](https://github.com/forcedotcom/telemetry/compare/4.1.8...4.1.9) (2023-09-30)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.2.10 to 5.3.1 ([6d03ed7](https://github.com/forcedotcom/telemetry/commit/6d03ed70863bda0f324408f335ee6243d0026f48))



## [4.1.8](https://github.com/forcedotcom/telemetry/compare/4.1.7...4.1.8) (2023-09-28)


### Bug Fixes

* **deps:** bump get-func-name from 2.0.0 to 2.0.2 ([be6a5f4](https://github.com/forcedotcom/telemetry/commit/be6a5f43980b672f7dac953cc39181883dcbc0a7))



## [4.1.7](https://github.com/forcedotcom/telemetry/compare/4.1.6...4.1.7) (2023-09-23)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.2.9 to 5.2.10 ([fe9212b](https://github.com/forcedotcom/telemetry/commit/fe9212b30b4c99912ac22d5bad26e01adbf3edda))



## [4.1.6](https://github.com/forcedotcom/telemetry/compare/4.1.5...4.1.6) (2023-09-16)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.2.7 to 5.2.9 ([4a65cd8](https://github.com/forcedotcom/telemetry/commit/4a65cd89dd7fd44c6b0fe993fcdd805825ad326d))



## [4.1.5](https://github.com/forcedotcom/telemetry/compare/4.1.4...4.1.5) (2023-09-09)


### Bug Fixes

* **deps:** bump proxy-agent from 6.3.0 to 6.3.1 ([96b8b17](https://github.com/forcedotcom/telemetry/commit/96b8b174916bd9f401988e8ca7f798a8d262cbdb))



## [4.1.4](https://github.com/forcedotcom/telemetry/compare/4.1.3...4.1.4) (2023-09-09)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.2.5 to 5.2.7 ([0d8aca6](https://github.com/forcedotcom/telemetry/commit/0d8aca6a73fbc6824b538434eb9cb92713f75eef))



## [4.1.3](https://github.com/forcedotcom/telemetry/compare/4.1.2...4.1.3) (2023-09-02)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.2.1 to 5.2.5 ([3897108](https://github.com/forcedotcom/telemetry/commit/3897108391e580325a688197b4aabf68ade64d84))



## [4.1.2](https://github.com/forcedotcom/telemetry/compare/4.1.1...4.1.2) (2023-08-19)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.2.0 to 5.2.1 ([344a34b](https://github.com/forcedotcom/telemetry/commit/344a34b15ae35865993a19429280b14afe674a9c))



## [4.1.1](https://github.com/forcedotcom/telemetry/compare/4.1.0...4.1.1) (2023-08-19)


### Bug Fixes

* **deps:** bump applicationinsights from 2.7.0 to 2.7.3 ([8a2f1bc](https://github.com/forcedotcom/telemetry/commit/8a2f1bcdabc6c31012b5c8ef3f1ea9ebedb81638))



# [4.1.0](https://github.com/forcedotcom/telemetry/compare/4.0.17-qa.0...4.1.0) (2023-08-14)



## [4.0.17-qa.0](https://github.com/forcedotcom/telemetry/compare/4.0.16...4.0.17-qa.0) (2023-08-11)


### Features

* enabled as a standlone export ([7fd23b2](https://github.com/forcedotcom/telemetry/commit/7fd23b26f71608baf9408e3b2d50880d9a9dd77b))



## [4.0.16](https://github.com/forcedotcom/telemetry/compare/4.0.15...4.0.16) (2023-08-05)


### Bug Fixes

* **deps:** bump @salesforce/core from 5.1.4 to 5.2.0 ([5e0c253](https://github.com/forcedotcom/telemetry/commit/5e0c253e1824ed3cf3f68c81e0ec6c3050da566f))



## [4.0.15](https://github.com/forcedotcom/telemetry/compare/4.0.14...4.0.15) (2023-08-05)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 2.0.5 to 2.0.6 ([0b2eb7b](https://github.com/forcedotcom/telemetry/commit/0b2eb7b59b031029cdd4544bfd72c93a0b828fc2))



## [4.0.14](https://github.com/forcedotcom/telemetry/compare/4.0.13...4.0.14) (2023-08-03)


### Bug Fixes

* telemetry via proxy ([68a5cdd](https://github.com/forcedotcom/telemetry/commit/68a5cdd2b9fd974cf8157d1a9e5c6974e30d6ab5))



## [4.0.13](https://github.com/forcedotcom/telemetry/compare/4.0.12...4.0.13) (2023-07-22)


### Bug Fixes

* **deps:** bump @salesforce/core from 4.3.6 to 4.3.11 ([e681ca6](https://github.com/forcedotcom/telemetry/commit/e681ca6ed28ac8bc60833ae1c89c45cfac94d160))



## [4.0.12](https://github.com/forcedotcom/telemetry/compare/4.0.11...4.0.12) (2023-07-15)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 2.0.4 to 2.0.5 ([24906a7](https://github.com/forcedotcom/telemetry/commit/24906a7b5de62750c1c217dc9a7d6681998d81b6))



## [4.0.11](https://github.com/forcedotcom/telemetry/compare/4.0.10...4.0.11) (2023-07-11)


### Bug Fixes

* **deps:** bump semver from 5.7.1 to 5.7.2 ([9acadd2](https://github.com/forcedotcom/telemetry/commit/9acadd22d897a6e6b0c6108a37ffa7a4226f7ba9))



## [4.0.10](https://github.com/forcedotcom/telemetry/compare/4.0.9...4.0.10) (2023-07-09)


### Bug Fixes

* **deps:** bump @salesforce/core from 4.3.5 to 4.3.6 ([8bbfde0](https://github.com/forcedotcom/telemetry/commit/8bbfde03cea02d2d74303ba3958d65ec41da360f))



## [4.0.9](https://github.com/forcedotcom/telemetry/compare/4.0.8...4.0.9) (2023-07-08)


### Bug Fixes

* **deps:** bump tough-cookie from 4.0.0 to 4.1.3 ([76afd7e](https://github.com/forcedotcom/telemetry/commit/76afd7e5adec18c9cde8af6f1348e34d27873d1e))



## [4.0.8](https://github.com/forcedotcom/telemetry/compare/4.0.7...4.0.8) (2023-07-08)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 2.0.3 to 2.0.4 ([c90cbb5](https://github.com/forcedotcom/telemetry/commit/c90cbb503ccb32844b34a98163d93b4ce25cc17f))



## [4.0.7](https://github.com/forcedotcom/telemetry/compare/4.0.6...4.0.7) (2023-07-01)


### Bug Fixes

* **deps:** bump @salesforce/core from 4.3.2 to 4.3.5 ([81ab03d](https://github.com/forcedotcom/telemetry/commit/81ab03da0c37f514a1cb959915d1ef19836a5d49))



## [4.0.6](https://github.com/forcedotcom/telemetry/compare/4.0.5...4.0.6) (2023-06-24)


### Bug Fixes

* **deps:** bump @salesforce/core from 4.3.1 to 4.3.2 ([f83bd27](https://github.com/forcedotcom/telemetry/commit/f83bd271fe5441ee9c6cf64d39c3a2355441e284))



## [4.0.5](https://github.com/forcedotcom/telemetry/compare/4.0.4...4.0.5) (2023-06-17)


### Bug Fixes

* **deps:** bump @salesforce/core from 4.2.1 to 4.3.1 ([d613a9c](https://github.com/forcedotcom/telemetry/commit/d613a9c8d314437750fd087e5d7032691a3efbca))



## [4.0.4](https://github.com/forcedotcom/telemetry/compare/4.0.3...4.0.4) (2023-06-10)


### Bug Fixes

* **deps:** bump @salesforce/core from 4.1.0 to 4.2.1 ([eac9f5a](https://github.com/forcedotcom/telemetry/commit/eac9f5a7f17103a8e814b627c8a7d72f2aa67e42))



## [4.0.3](https://github.com/forcedotcom/telemetry/compare/4.0.2...4.0.3) (2023-06-05)


### Bug Fixes

* **deps:** devScripts update ([#232](https://github.com/forcedotcom/telemetry/issues/232)) ([33a8fc4](https://github.com/forcedotcom/telemetry/commit/33a8fc49ca6657291e5a48a0f4fa08ae9b7a5d91))



## [4.0.2](https://github.com/forcedotcom/telemetry/compare/4.0.1...4.0.2) (2023-06-03)


### Bug Fixes

* **deps:** bump applicationinsights from 2.6.0 to 2.7.0 ([3aa3c64](https://github.com/forcedotcom/telemetry/commit/3aa3c64a8453cf50f8aa0eaaf0aa1e2b01736c7e))



## [4.0.1](https://github.com/forcedotcom/telemetry/compare/3.2.29...4.0.1) (2023-05-28)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.36.1 to 3.36.2 ([311eab8](https://github.com/forcedotcom/telemetry/commit/311eab87e7acc829edd7511c7e421f285363aa2e))



## [3.2.29](https://github.com/forcedotcom/telemetry/compare/3.2.28...3.2.29) (2023-05-14)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.36.0 to 3.36.1 ([16527d6](https://github.com/forcedotcom/telemetry/commit/16527d6a7c63c4ac7335ed2dd244fc6cbd4b7ea8))



## [3.2.28](https://github.com/forcedotcom/telemetry/compare/3.2.27...3.2.28) (2023-05-06)


### Bug Fixes

* **deps:** bump applicationinsights from 2.5.1 to 2.6.0 ([2d22fd3](https://github.com/forcedotcom/telemetry/commit/2d22fd326463eb4118903291cf60d966bbe332f8))



## [3.2.27](https://github.com/forcedotcom/telemetry/compare/3.2.26...3.2.27) (2023-04-30)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.34.8 to 3.36.0 ([70adaaf](https://github.com/forcedotcom/telemetry/commit/70adaaf4f3c69191f692e92e62786b25ee644287))



## [3.2.26](https://github.com/forcedotcom/telemetry/compare/3.2.25...3.2.26) (2023-04-29)


### Bug Fixes

* **deps:** bump axios from 1.3.6 to 1.4.0 ([45ee0fd](https://github.com/forcedotcom/telemetry/commit/45ee0fdd18ee04052f68cbaf5929c89469abaa18))



## [3.2.25](https://github.com/forcedotcom/telemetry/compare/3.2.24...3.2.25) (2023-04-26)


### Bug Fixes

* use new config keys ([#203](https://github.com/forcedotcom/telemetry/issues/203)) ([d0d4729](https://github.com/forcedotcom/telemetry/commit/d0d47299d5631704d0a668fe19fcedcea2ee43ac))



## [3.2.24](https://github.com/forcedotcom/telemetry/compare/3.2.23...3.2.24) (2023-04-22)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.34.7 to 3.34.8 ([146d35f](https://github.com/forcedotcom/telemetry/commit/146d35fcd8dba5bbb467e21985f8094c37da6ef2))



## [3.2.23](https://github.com/forcedotcom/telemetry/compare/3.2.22...3.2.23) (2023-04-20)


### Bug Fixes

* enable strict null checks ([b7bc7dc](https://github.com/forcedotcom/telemetry/commit/b7bc7dcacc535367ad630f1fdecaeb508dcae7e1))



## [3.2.22](https://github.com/forcedotcom/telemetry/compare/3.2.21...3.2.22) (2023-04-01)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.34.4 to 3.34.6 ([3a311ce](https://github.com/forcedotcom/telemetry/commit/3a311ce914f871e976289103ff9967635229a481))



## [3.2.21](https://github.com/forcedotcom/telemetry/compare/3.2.20...3.2.21) (2023-03-26)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.34.1 to 3.34.4 ([dd4f658](https://github.com/forcedotcom/telemetry/commit/dd4f6588835abb87b4adb69e151de2778c3745af))



## [3.2.20](https://github.com/forcedotcom/telemetry/compare/3.2.19...3.2.20) (2023-03-18)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.33.6 to 3.34.1 ([492a989](https://github.com/forcedotcom/telemetry/commit/492a98996ec6bf46ef9e7546cf6d1c0c42eebb2d))



## [3.2.19](https://github.com/forcedotcom/telemetry/compare/3.2.18...3.2.19) (2023-03-04)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.33.4 to 3.33.6 ([1c66b4a](https://github.com/forcedotcom/telemetry/commit/1c66b4a4d80a423c4a668c8117f78496f37c2483))



## [3.2.18](https://github.com/forcedotcom/telemetry/compare/3.2.17...3.2.18) (2023-02-25)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.33.1 to 3.33.4 ([965ac82](https://github.com/forcedotcom/telemetry/commit/965ac823e8a2eda098f17b9ba2b3a3ce6af8f061))



## [3.2.17](https://github.com/forcedotcom/telemetry/compare/3.2.16...3.2.17) (2023-02-12)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 1.7.2 to 1.7.3 ([a27c7c8](https://github.com/forcedotcom/telemetry/commit/a27c7c8940a5220225e418b63e819242814b0709))



## [3.2.16](https://github.com/forcedotcom/telemetry/compare/3.2.15...3.2.16) (2023-01-28)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.32.13 to 3.33.1 ([469b699](https://github.com/forcedotcom/telemetry/commit/469b6996d5d8ebc2b77e6138b53eea1d8d639c56))



## [3.2.15](https://github.com/forcedotcom/telemetry/compare/3.2.14...3.2.15) (2023-01-15)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.32.12 to 3.32.13 ([646f375](https://github.com/forcedotcom/telemetry/commit/646f3759441260368a4173750d9a08cf3101d07a))



## [3.2.14](https://github.com/forcedotcom/telemetry/compare/3.2.13...3.2.14) (2023-01-14)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 1.7.1 to 1.7.2 ([8780238](https://github.com/forcedotcom/telemetry/commit/878023871557d781d698a9937f46e20ec2a7b376))



## [3.2.13](https://github.com/forcedotcom/telemetry/compare/3.2.12...3.2.13) (2023-01-07)


### Bug Fixes

* **deps:** bump json5 from 1.0.1 to 1.0.2 ([6b2ddb1](https://github.com/forcedotcom/telemetry/commit/6b2ddb13c3f8f0db24f97d0756b560d1b97638cb))



## [3.2.12](https://github.com/forcedotcom/telemetry/compare/3.2.11...3.2.12) (2022-12-24)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.32.11 to 3.32.12 ([9db59a3](https://github.com/forcedotcom/telemetry/commit/9db59a310d209c0913035947688a75de3d4be512))



## [3.2.11](https://github.com/forcedotcom/telemetry/compare/3.2.10...3.2.11) (2022-12-17)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.32.9 to 3.32.11 ([adb821b](https://github.com/forcedotcom/telemetry/commit/adb821b263e2adaa153546d15269e7bf2eacdafa))



## [3.2.10](https://github.com/forcedotcom/telemetry/compare/3.2.9...3.2.10) (2022-12-10)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.32.6 to 3.32.9 ([51a30cd](https://github.com/forcedotcom/telemetry/commit/51a30cd6b13877260aee157a10f2e68ec56cd6a7))



## [3.2.9](https://github.com/forcedotcom/telemetry/compare/3.2.8...3.2.9) (2022-12-03)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.32.2 to 3.32.6 ([ea1acb5](https://github.com/forcedotcom/telemetry/commit/ea1acb5629e3a6c9debaf990bf52b12801cb16a4))



## [3.2.8](https://github.com/forcedotcom/telemetry/compare/3.2.7...3.2.8) (2022-11-27)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.32.1 to 3.32.2 ([82360be](https://github.com/forcedotcom/telemetry/commit/82360be84718b817315feb7c415ad2f6c798d983))



## [3.2.7](https://github.com/forcedotcom/telemetry/compare/3.2.6...3.2.7) (2022-11-20)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.31.18 to 3.32.1 ([4149629](https://github.com/forcedotcom/telemetry/commit/41496291c7e39b88dcf7c9ed9b7a962a150359e5))



## [3.2.6](https://github.com/forcedotcom/telemetry/compare/3.2.5...3.2.6) (2022-11-12)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.31.17 to 3.31.18 ([b59b68b](https://github.com/forcedotcom/telemetry/commit/b59b68b95271a1a8e9fd948f57a698f62492fb62))



## [3.2.5](https://github.com/forcedotcom/telemetry/compare/3.2.4...3.2.5) (2022-10-30)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.31.16 to 3.31.17 ([e37d9b3](https://github.com/forcedotcom/telemetry/commit/e37d9b34a55fa694ae35c058821f18c33fd70033))



## [3.2.4](https://github.com/forcedotcom/telemetry/compare/3.2.3...3.2.4) (2022-10-29)


### Bug Fixes

* **deps:** bump @salesforce/ts-types from 1.5.21 to 1.7.0 ([0e24fcd](https://github.com/forcedotcom/telemetry/commit/0e24fcd6846fdf0d9f7a2fc9351c7d246abe8559))



## [3.2.3](https://github.com/forcedotcom/telemetry/compare/3.2.2...3.2.3) (2022-10-22)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.31.10 to 3.31.16 ([e74d03b](https://github.com/forcedotcom/telemetry/commit/e74d03b0796012d73b9f5d0ebb2d15b3170314a1))



## [3.2.2](https://github.com/forcedotcom/telemetry/compare/v3.2.1...3.2.2) (2022-10-15)


### Bug Fixes

* **deps:** bump @salesforce/core from 3.30.13 to 3.31.10 ([b85e548](https://github.com/forcedotcom/telemetry/commit/b85e5485db52d744f542b003fd9edb70b86852cc))



## [3.2.1](https://github.com/forcedotcom/telemetry/compare/v3.2.0...v3.2.1) (2022-05-06)


### Bug Fixes

* bump to core 3 ([#42](https://github.com/forcedotcom/telemetry/issues/42)) ([9ab8b09](https://github.com/forcedotcom/telemetry/commit/9ab8b093cc8116bde47e8688298f5ac7742c3944))



# [3.2.0](https://github.com/forcedotcom/telemetry/compare/v3.0.0...v3.2.0) (2022-01-06)


### Bug Fixes

* release 3.0.1 ([050953a](https://github.com/forcedotcom/telemetry/commit/050953a117a4f3c6c5a2100d2a47e80719e64976))
* replace homedir ([2bcb2ed](https://github.com/forcedotcom/telemetry/commit/2bcb2ede66dc7ef3c14cb40d530fb34530b84147))
* sanitizing exception strings ([b12c52c](https://github.com/forcedotcom/telemetry/commit/b12c52cad97b736bcb0e5968c8427ae89f0d8397))
* sinon types match sinon ([4cbefbf](https://github.com/forcedotcom/telemetry/commit/4cbefbf4ded50b4fdd1f451e27aba449c886b481))
* typescript bump and fixes ([012bcff](https://github.com/forcedotcom/telemetry/commit/012bcffee2655705b0e97684eec20b81d3f9e6f2))


### Features

* bump version of core and axios ([376ae9c](https://github.com/forcedotcom/telemetry/commit/376ae9c2c2c26517f2ede7e1ac7b065caeca9390))



# [3.0.0](https://github.com/forcedotcom/telemetry/compare/9336302f15b43bd824ec70fe604e05a6bb2f5ba2...v3.0.0) (2021-07-08)


### Features

* publish ([9336302](https://github.com/forcedotcom/telemetry/commit/9336302f15b43bd824ec70fe604e05a6bb2f5ba2))



