# Check an end plate connection to EN 1993-1-8

app: detailcraft
version: 0.13
status: draft
license: Apache-2.0

## What it does

New in 0.13: type the shear on a connection and DetailCraft checks its bolts, plate and welds to EN 1993-1-8, one row for each component with its clause, the force on it (Ed), its resistance (Rd) and the ratio Ed / Rd. Here a shear of 300 kN is put on an end plate connection of the sample frame.

This is an aid until an engineer has reviewed it; the panel says so.

No file is needed: the sample frame comes with the app. `sample-frame-eurocode.detailcraft` is the frame saved after these steps (made in DetailCraft itself, free to use); you do not need it to follow along.

## Run it

1. Open DetailCraft (in the browser at https://getcadcraft.com/use/detailcraft, or in CadCraft Studio). On the "Start a model" card press **Try a sample file**.
2. Open the **Analysis** tab under the 3D view and set the design code to **EN 1990 + EN 1993-1-1 (Eurocode)**. (Drag the dividers of the left panel to give Properties room: down for the one above Browser, to the right for the one beside the 3D view.)
3. In the left panel, under **Browser**, click **End plate connection j12**.
4. In Properties press **Use EN values** (bolt class 8.8, plate S355), then type `300` in **Shear VEd (kN)** and press Tab.
5. Read the table under **Check to EN 1993-1-8**.

## What you should see

```
Component                Clause                   Ed        Rd         Ed / Rd
Shear of the beam web    EN 1993-1-1 (6.18)       300.0 kN  496.2 kN   0.605
Bolts in shear           EN 1993-1-8 Table 3.4    300.0 kN  752.6 kN   0.399
Bearing on the support   EN 1993-1-8 Table 3.4    300.0 kN  2258.4 kN  0.133
Bearing on the plate     EN 1993-1-8 Table 3.4    300.0 kN  2778.5 kN  0.108
Welds in shear           EN 1993-1-8 §4.5.3.3     300.0 kN  1026.6 kN  0.292
```

and under the table "All the checks pass. Governing: Shear of the beam web, ratio 0.605". The web row has the smallest Rd (496.2 kN), so it is the first to reach 1 as the shear grows.

![The EN 1993-1-8 check of an end plate connection in DetailCraft 0.13](screenshot.png)
