# Agent notes

This repository has no hosted CI. Its checks run locally with Bellows, from the repository root in a Flox shell with Node 22:

```sh
bellows verify --repository daily-coding-problem/top-n-most-recently-asked-problems --base origin/main --profile local
```

The local profile checks the syntax of both scripts and runs the Node test suite in `test/`. Do not add `--report`, which publishes a status.
