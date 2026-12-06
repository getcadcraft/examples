# Tidy a drawing with an AI assistant (MCP)

app: cadcraft (MCP server, @getcadcraft/mcp)
version: 0.10 apps, @getcadcraft/mcp 0.9.1
checked: 0.13
status: ready
license: Apache-2.0

## What it does

Shows what your own AI assistant does with CadCraft's MCP server when you ask: *"Check plan.dxf against our office standards, fix what fails, and give me a PDF."* `recipe.mjs` makes exactly the tool calls an assistant would (open, describe, check, run a LISP routine, check again, save, plot) and prints each one, so you can see the steps and repeat them. The apps contain no AI; the server gives your assistant tools, and you choose which.

Files: `plan.dxf` (a small kitchen plan, everything on layer 0, drawn by `make-plan.lsp` in [cli-check-standards](../cli-check-standards/)), `office-standards.json` (the rules), `tidy.lsp` (the fix: the TIDY command).

## Run it

With Node 20.19 or later, in this folder:

```
node recipe.mjs
```

It starts the server with `npx -y @getcadcraft/mcp --root <this folder> --allow read,edit,save,export`. The server only reaches files in that folder.

**With your assistant instead:** add the server to your MCP client's settings (a stdio server), then ask in your own words:

```json
{ "mcpServers": { "cadcraft": { "command": "npx", "args": ["-y", "@getcadcraft/mcp", "--root", "/path/to/this/folder", "--allow", "read,edit,save,export"] } } }
```

Start with `--allow read` if you'd like it to look before it changes anything. Every edit is one undo step, and the server can only write inside its `--root` folders. What your assistant reads goes to whoever runs that assistant: use one that runs on your own computer for drawings that must stay private.

## What you should see

Three findings before, none after, and two new files next to the recipe: `plan-tidy.dxf` and `plan-tidy.pdf`.

```
> drawing_check …
  layers.noObjectsOn: 11 objects are on layer "0".
  objects.colorByLayer: 4 object(s) have their own colour instead of ByLayer.
  objects.textHeights: 1 text(s) use a height not in 180, 250, 350.
> script_run {"doc":"d1","language":"lisp","script":"<1665 characters>"}
  TIDY: 11 object(s) moved off layer 0, colours set to ByLayer, text heights snapped.
> drawing_check …
  no findings
3 finding(s) before, 0 after.
```

The exit code is 0 when the drawing passes, so the script also works as a check in a build.

![recipe.mjs in a terminal](screenshot.png)
