# Check drawings against office standards (command line)

app: cadcraft (command line, @getcadcraft/mcp)
version: 0.10 apps, @getcadcraft/mcp 0.9.1
checked: 0.13
status: ready
license: Apache-2.0

## What it does

Keeps your office's drawing rules in a file (`office-standards.json`: nothing on layer 0, only the office layers, colours ByLayer, text 180, 250 or 350 high) and checks drawings against it with `cadcraft check`, which exits with code 1 when something fails, so it fits in a script or a build. Then it fixes `plan.dxf` with a LISP routine (`tidy.lsp`, the TIDY command) through `cadcraft run`, no window, and checks again.

`plan.dxf` was drawn by `make-plan.lsp` (in this folder) and is free to use. `tidy.lsp` also works in CadCraft itself: APPLOAD it and type `TIDY`.

## Run it

Install the command line once (Node 20.19 or later): `npm install -g @getcadcraft/mcp`, which gives you `cadcraft`. Then, in this folder, the commands in [recipe.md](recipe.md):

```
cadcraft check plan.dxf --rules office-standards.json
( cat tidy.lsp; echo '(c:tidy)' ) > tidy-now.lsp
cadcraft run tidy-now.lsp plan.dxf -o plan-tidy.dxf
cadcraft check plan-tidy.dxf --rules office-standards.json
```

`cadcraft run` runs the file's top level, so the second line adds the call `(c:tidy)` after the routine. For a whole folder: `cadcraft check *.dwg *.dxf --rules office-standards.json`.

## What you should see

Three findings and exit code 1 for `plan.dxf`; TIDY changes 11 objects; `plan-tidy.dxf: no findings.` and exit code 0.

![The recipe in a terminal](screenshot.png)
