# Type feet and inches in a steel model

app: detailcraft
version: 0.17
status: ready
license: Apache-2.0

## What it does

Copies a beam of the sample frame 4 feet down by typing the distance as `-4'-0"`, then writes the
drawings and lists in feet, inches and pounds. The model itself stays in millimeters.

## Run it

1. Open [DetailCraft](https://getcadcraft.com/detail), press **Open** (the folder button at the top left)
   and choose [sample-frame.detailcraft](sample-frame.detailcraft).
2. In the **Browser** panel, click the first beam, **B1 W16x26**.
3. In **Properties**, under **Move, rotate, mirror**, type `-4'-0"` in **Move by z (mm)**, tick
   **Keep the original (make a copy)** and press **Move**.
4. Open **Settings** (the gear at the top right), choose **Drawings**, set **Units on the drawings
   and lists** to **Feet and inches (to 1/16 in.)** and press **Done**. The setting is kept; set it
   back to **Millimeters** there when you want.
5. Open the **Bill of materials** tab at the bottom.

## What you should see

The status bar says `Copied 1 member x 0, y 0, z -1219 mm away`, and there are now five beams.
The copy has no end plates, because a connection comes along only when every member it joins is
copied. The bill of materials reads **Parts — 7307.0 lb**, with lengths in feet and inches:

| Part mark | Type | Length (ft-in) | Count |
|---|---|---|---|
| b1 | beam (the copy) | 19'-8 1/4" | 1 |
| b2 | beam | 18'-6 7/16" | 4 |

![A copied beam and the bill of materials in feet and inches in DetailCraft 0.17](screenshot.png)
