# Convert and plot drawings (command line)

app: cadcraft (command line, @getcadcraft/mcp)
version: 0.10 apps, @getcadcraft/mcp 0.9.1
checked: 0.16
status: ready
license: Apache-2.0

## What it does

Saves a drawing for a consultant in an older DWG version, reads what is in it, and plots it to a PDF at a set scale, all with `cadcraft` from a terminal, no window. The same commands take wildcards and a folder for a whole job.

`kitchen.dxf` is the tidied plan from [cli-check-standards](../cli-check-standards/) and is free to use.

## Run it

Install the command line once (Node 20.19 or later): `npm install -g @getcadcraft/mcp`. Then, in this folder, the commands in [recipe.md](recipe.md):

```
mkdir out
cadcraft convert kitchen.dxf out/kitchen-2013.dwg --version 2013
cadcraft info out/kitchen-2013.dwg
cadcraft plot kitchen.dxf out/kitchen.pdf --paper iso-a3 --scale 1:25 --color
```

`cadcraft` writes into folders that exist; it does not make them, hence `mkdir out`.

## What you should see

```
Wrote out/kitchen-2013.dwg (DWG 2013, 6.9 KB, 11 objects).
kitchen-2013: DWG 2013 (AC1027)
11 objects on 5 layers; units unitless, decimal lengths
Extents 0, 0 to 6000, 4000
By type: poly 4, circle 4, line 1, arc 1, text 1
Sheets: Layout1 (12 × 9 mm)
Wrote out/kitchen.pdf (1.7 KB): Model 420 × 297 mm at 1:25.
```

and an A3 PDF with the plan at 1:25, in the layers' colors (the picture below is that PDF).

![The plotted PDF](screenshot.png)
