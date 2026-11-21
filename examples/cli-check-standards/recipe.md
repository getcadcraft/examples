# Commands

In this folder, after `npm install -g @getcadcraft/mcp` (or put `npx -p @getcadcraft/mcp` in front of each `cadcraft`).

macOS, Linux, Git Bash or WSL:

```
cadcraft check plan.dxf --rules office-standards.json
( cat tidy.lsp; echo '(c:tidy)' ) > tidy-now.lsp
cadcraft run tidy-now.lsp plan.dxf -o plan-tidy.dxf
cadcraft check plan-tidy.dxf --rules office-standards.json
```

Windows PowerShell, the second line instead:

```
(Get-Content tidy.lsp) + '(c:tidy)' | Set-Content tidy-now.lsp
```

To make `plan.dxf` again from scratch, run `make-plan.lsp` the same way on any drawing, or through the MCP server's `drawing_new` and `script_run` (language `lisp`), then `drawing_save`.
