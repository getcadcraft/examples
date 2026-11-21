# Adding an example

1. Copy `_template/` to `examples/<your-slug>/` (lower case, words joined with `-`).
2. Write the README: first line `# Title`, then the lines `app:`, `version:`, `status: draft` and `license:`, then the sections **What it does**, **Run it**, **What you should see**.
3. Add your script and, if it needs one, a small step file. Only send files you made or that are free to share, and say which in the README.
4. Run it, take a screenshot of the result, save it as `screenshot.png`, and change `status: draft` to `status: ready`.
5. `node tools/check-examples.mjs`, then open a pull request. A maintainer reviews every change before it is merged.
