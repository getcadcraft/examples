# A bolt flange from one command

app: cadcraft
version: 0.17
status: ready
license: Apache-2.0

## What it does

A LISP command that draws a round flange with a bore and six bolt holes on a layer of its own,
hatches the metal, and prints the net area. It drives `-LAYER`, `-ARRAY`, `-HATCH` and `AREA`
the way a script does: every question is answered on the command line. Change the four numbers at
the top of [bolt-flange.lsp](bolt-flange.lsp) for another size.

## Run it

1. Open [CadCraft](https://getcadcraft.com/cad) with a new drawing.
2. Type `APPLOAD`, press **Load a file…** and choose `bolt-flange.lsp`.
3. Type `FLANGE`.

## What you should see

A circle of radius 60 with a bore of radius 20 and six holes on a circle of radius 45, hatched
with ANSI31 between them. The outline is on layer FLANGE, the hatch on FLANGE-HATCH. `AREA` adds
the plate and takes off the seven openings, and the command line ends with:

```
Total area = 9374.5125
Flange: 6 bolt holes, net area 9374.51
```

![The bolt flange drawn and hatched in CadCraft 0.17](screenshot.png)
