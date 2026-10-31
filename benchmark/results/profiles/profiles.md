| API | Wall ms | Queries | Peak MB | Included files | Largest unit |
|---|---:|---:|---:|---:|---|
| tca_api | 63 | 5 | 20.6 | 757 | `middleware: maikschneider/tca-api/middleware` 9 ms, 5 queries |
| t3api | 72 | 66 | 30.0 | 1255 | `middleware: sourcebroker/t3api/process-api-request` 40 ms, 62 queries |
| sg_apicore | 52 | 38 | 20.6 | 730 | `middleware: sgalinski/sg-apicore/api-request` 11 ms, 37 queries |
| nnrestapi | 195 | 69 | 20.7 | 1108 | `middleware: nnrestapi/resolver` 50 ms, 64 queries |
| Record API | 121 | 65 | 20.6 | 782 | `middleware: typo3-api-benchmark/recordapi/api` 68 ms, 65 queries |
| Extbase | 121 | 67 | 20.6 | 1154 | `typoscript: Page generation / Page generation PAGE object / 10 [EXTBASEPLUGIN]` 58 ms, 62 queries |

Findings:

- **t3api** (warning): page repeats 3 statements 60 times (3.3 ms)
- **t3api** (notice): 12 deprecation(s) triggered, 1 distinct
- **sg_apicore** (notice): page repeats 3 statements 35 times (2.0 ms)
- **nnrestapi** (warning): page repeats 3 statements 60 times (7.0 ms)
- **Record API** (warning): page repeats 3 statements 60 times (11.7 ms)
- **Extbase** (warning): page repeats 3 statements 60 times (10.4 ms)

Wall time includes the sampling overhead of the profiler; compare it between APIs, not with the load test.
