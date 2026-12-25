# Agent notes

This repository has no hosted CI. Bellows is its merge check. With Bellows and Flox installed, commit first, then run this from the repository root before each push or merge; it tests only committed files and starts the Flox environment itself.

```sh
bellows verify --repository daily-coding-problem/top-n-most-recently-asked-problems --base origin/main --profile local
```

The local profile checks the syntax of both scripts and runs the Node test suite in `test/`. Do not add `--report`, which publishes a status.
