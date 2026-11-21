# Commands

In this folder, after `npm install -g @getcadcraft/mcp` (or put `npx -p @getcadcraft/mcp` in front of each `cadcraft`).

```
mkdir out
cadcraft convert kitchen.dxf out/kitchen-2013.dwg --version 2013
cadcraft info out/kitchen-2013.dwg
cadcraft plot kitchen.dxf out/kitchen.pdf --paper iso-a3 --scale 1:25 --color
```

A whole folder at once:

```
cadcraft convert drawings/*.dwg drawings/*.dxf out --to dwg --version 2013
cadcraft plot drawings/*.dwg plots --all
```

Versions for `--version`: 2000, 2004, 2007, 2010, 2013, 2018. Paper for `--paper`: iso-a4 … iso-a0, letter, legal, ansi-b … ansi-d, arch-c … arch-e. `--scale` takes 1:N or `fit`.
