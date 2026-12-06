# Channel flow

app: partcraft
version: 0.13
status: ready
license: Apache-2.0

## What it does

Flow through a 60 × 24 cell channel past a round post, by the lattice Boltzmann method, driven by a body force with walls at the top and bottom.

## Run it

Open PartCraft (in the browser at https://getcadcraft.com/use/partcraft, or in CadCraft Studio), go to the Script workspace, open **example_channel** from the library (or paste example_channel.craft), and press F5.

## What you should see

The speed on the canvas and in the dock (pick a cell to read it), the convergence plot, and the Reynolds number on the post diameter. In 0.13 the console ends with:

```
lbm2d: 60 × 24 cells (1280 fluid), 2200 steps, converged, max |u| 0.02766, ν = 0.1
mean velocity 0.01311, Reynolds number on the post 0.9
```

![The finished run in PartCraft 0.13](screenshot.png)
