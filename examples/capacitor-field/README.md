# Capacitor field

app: partcraft
version: 0.13
status: ready
license: Apache-2.0

## What it does

Two parallel plates, 4 mm wide and 1 mm apart, at +0.5 V and −0.5 V in air, seen end-on. The script solves for the potential in a 16 × 16 mm box, takes the capacitance per length from the stored energy, and compares it with the ideal ε0·w/d and with Palmer's fringing formula.

## Run it

Open PartCraft (in the browser at https://getcadcraft.com/use/partcraft, or in CadCraft Studio), go to the Script workspace, open **example_capacitor** from the library (or paste example_capacitor.craft), and press F5.

## What you should see

The potential and the field lines bending round the plate edges, and a plot of the potential along the vertical centre line. The printed capacitance sits above the ideal value because of fringing. In 0.13 the console ends with:

```
C' = 4.801e-11 F/m: 1.356 × the ideal ε0 w/d = 3.542e-11 F/m (fringing); Palmer's formula 1.336 × (+1.5 %)
charge on the + plate 4.801e-11 C/m (= C'·V 4.801e-11)
```

![The finished run in PartCraft 0.13](screenshot.png)
