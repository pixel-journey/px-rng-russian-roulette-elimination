# Entropy 3 hits the same seat as entropy 0

With three alive seats, the index is the first 16 hex digits modulo `3`.

| First digits | Index | Seat |
| --- | --- | --- |
| `0` | `0` | alice |
| `1` | `1` | bob |
| `2` | `2` | carol |
| `3` | `0` | alice |

`3` does not mean a fourth seat. It wraps to alice, the same seat as `0`.

A disconnect at second `1000` has its deadline at `1060`. Second `1059` still has `1` second of grace and the seat stays disconnected. Second `1060` forfeits it.

This file does not call `orng.wax`.
