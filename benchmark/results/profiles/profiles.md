| API | Wall ms | Queries | Peak MB | Included files | Largest unit |
|---|---:|---:|---:|---:|---|
| tca_api | 82 | 5 | 20.6 | 766 | `middleware: maikschneider/tca-api/middleware` 13 ms, 5 queries |
| t3api | 239 | 66 | 30.0 | 1258 | `middleware: sourcebroker/t3api/process-api-request` 147 ms, 62 queries |
| sg_apicore | 164 | 57 | 20.6 | 730 | `middleware: sgalinski/sg-apicore/api-request` 53 ms, 56 queries |
| nnrestapi | 190 | 69 | 24.0 | 1111 | `middleware: nnrestapi/resolver` 96 ms, 64 queries |
| Record API | 202 | 65 | 20.6 | 785 | `middleware: typo3-api-benchmark/recordapi/api` 89 ms, 65 queries |
| Extbase | 229 | 67 | 20.6 | 1157 | `typoscript: Page generation / Page generation PAGE object / 10 [EXTBASEPLUGIN]` 80 ms, 62 queries |

Findings:

- **t3api** (warning): page repeats 3 statements 60 times (17.6 ms)
- **t3api** (notice): 12 deprecation(s) triggered, 1 distinct
- **sg_apicore** (critical): page repeats 3 statements 54 times (21.1 ms)
- **nnrestapi** (warning): page repeats 3 statements 60 times (15.2 ms)
- **Record API** (warning): page repeats 3 statements 60 times (16.6 ms)
- **Extbase** (warning): page repeats 3 statements 60 times (19.9 ms)

Wall time includes the sampling overhead of the profiler; compare it between APIs, not with the load test.
