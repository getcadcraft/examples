# CadCraft examples

Scripts and recipes for the CadCraft apps that you can run, read and change: simulations in CraftScript, LISP routines, and recipes for the command line and for AI assistants.

| [![Lattice Boltzmann flow past a post, in PartCraft](examples/channel-flow/screenshot.png)](examples/channel-flow/) | [![Stress in a cantilever, checked against beam theory, in PartCraft](examples/cantilever-stress/screenshot.png)](examples/cantilever-stress/) | [![LAYSPLIT, a LISP routine, has moved every object to a layer named after its type, in CadCraft](examples/layer-split/screenshot.png)](examples/layer-split/) |
|---|---|---|
| **[Channel flow](examples/channel-flow/)**: lattice Boltzmann flow past a post | **[Cantilever stress](examples/cantilever-stress/)**: a solved beam, checked against beam theory | **[Layer split](examples/layer-split/)**: a LISP routine that sorts a drawing onto layers by type |

## Run one now

Nothing to install: the apps run in the browser.

1. Open [getcadcraft.com/use/partcraft](https://getcadcraft.com/use/partcraft) and go to the **Script** workspace.
2. Open **example_channel** from the library.
3. Press **F5**.

The flow past the post draws on the canvas, and the console ends with:

```
lbm2d: 60 × 24 cells (1280 fluid), 2200 steps, converged, max |u| 0.02766, ν = 0.1
mean velocity 0.01311, Reynolds number on the post 0.9
```

Prefer a terminal? With Node 20.19 or newer, from a clone of this repository:

```sh
npm install -g @getcadcraft/mcp
cd examples/cli-convert-and-plot && mkdir out
cadcraft plot kitchen.dxf out/kitchen.pdf --paper iso-a3 --scale 1:25 --color
```

That writes an A3 PDF of the plan at 1:25.

## Every app

Each app's own repository carries a copy of its examples, so a clone of the app has them too. This repository is where they are kept and checked.

| App | Examples | In its repository |
|---|---|---|
| CadCraft | [Bolt flange](examples/bolt-flange/), [Box area](examples/box-area/), [Check drawings against office standards (command line)](examples/cli-check-standards/), [Convert and plot drawings (command line)](examples/cli-convert-and-plot/), [Layer split](examples/layer-split/), [Number tags](examples/number-tags/), [Tidy a drawing with an AI assistant (MCP)](examples/mcp-tidy-a-drawing/), [QR label](examples/qr-label/), [Ring text](examples/ring-text/) | [cadcraft/EXAMPLES.md](https://github.com/getcadcraft/cadcraft/blob/main/EXAMPLES.md) |
| BimCraft | [Fit check on a furnished loft](examples/bim-loft-fit-check/), [Clash check on a plant room](examples/bim-plant-room-clash/), [Room from typed lengths](examples/bim-room-from-lengths/) | [bimcraft/EXAMPLES.md](https://github.com/getcadcraft/bimcraft/blob/main/EXAMPLES.md) |
| ModelCraft | [Box volume](examples/model-box-volume/), [Contours of a column every 30 mm](examples/model-contours/), [Stretch a column and keep its volume](examples/model-deform-stretch/) | [modelcraft/EXAMPLES.md](https://github.com/getcadcraft/modelcraft/blob/main/EXAMPLES.md) |
| MarkupCraft | [Compare two revisions and cloud what changed](examples/markup-compare-revisions/), [Select markups with a lasso](examples/markup-lasso-select/), [Set a sheet's scale and measure a length](examples/markup-measure-a-length/) | [markupcraft/EXAMPLES.md](https://github.com/getcadcraft/markupcraft/blob/main/EXAMPLES.md) |
| TakeoffCraft | [Count every symbol in a plan set](examples/takeoff-count-everything/), [Kitchen job: quantities and job total](examples/takeoff-kitchen-bid/), [Rename and recolor an item](examples/takeoff-rename-item/) | [takeoffcraft/EXAMPLES.md](https://github.com/getcadcraft/takeoffcraft/blob/main/EXAMPLES.md) |
| CivilCraft | [An alignment from typed points](examples/civil-alignment-length/), [Compare contouring methods on the sample site](examples/civil-contouring-methods/), [Lower a detention basin and read the earthwork](examples/civil-detention-earthwork/) | [civilcraft/EXAMPLES.md](https://github.com/getcadcraft/civilcraft/blob/main/EXAMPLES.md) |
| DetailCraft | [A beam's marks and cut length](examples/detail-beam-properties/), [Bill of materials of the sample frame](examples/detail-bill-of-materials/), [Type feet and inches in a steel model](examples/detail-feet-and-inches/) | [detailcraft/EXAMPLES.md](https://github.com/getcadcraft/detailcraft/blob/main/EXAMPLES.md) |
| PartCraft | [Cantilever stress](examples/cantilever-stress/), [Capacitor field](examples/capacitor-field/), [Channel flow](examples/channel-flow/) | [partcraft/EXAMPLES.md](https://github.com/getcadcraft/partcraft/blob/main/EXAMPLES.md) |

## The examples

### Simulation, inside a CAD scripting language

CraftScript in PartCraft solves and plots as well as models. Each of these checks its own answer against theory.

| Example | What it shows |
|---|---|
| [channel-flow](examples/channel-flow/) | lattice Boltzmann flow past a post in a channel, with the Reynolds number |
| [cantilever-stress](examples/cantilever-stress/) | a cantilever meshed with cubes and solved at four element sizes, against beam theory |
| [capacitor-field](examples/capacitor-field/) | the potential and field round two plates, capacitance with fringing |

### An AI assistant that works on a drawing

| Example | What it shows |
|---|---|
| [mcp-tidy-a-drawing](examples/mcp-tidy-a-drawing/) | what an assistant does through the MCP server to check, fix and plot a drawing, step by step |

The apps contain no AI: your assistant brings its own, and you decide what it may read and change. The server is [`@getcadcraft/mcp`](https://www.npmjs.com/package/@getcadcraft/mcp) ([source](https://github.com/getcadcraft/mcp)).

### LISP routines in CadCraft

| Example | What it shows |
|---|---|
| [bolt-flange](examples/bolt-flange/) | FLANGE: a flange drawn, arrayed, hatched and measured with `-LAYER`, `-ARRAY`, `-HATCH` and `AREA` |
| [box-area](examples/box-area/) | BOXAREA: draw a rectangle with `(command …)` and print its area |
| [number-tags](examples/number-tags/) | NTAG: numbered tags at picked points, numbering kept between runs |
| [layer-split](examples/layer-split/) | LAYSPLIT: every object to a layer named after its type |
| [qr-label](examples/qr-label/) | QRLABEL: a QR code for a link, as geometry, with the link written under it |
| [ring-text](examples/ring-text/) | RINGTEXT: a round badge with your words set round it by TEXTPATH |

### The command line

| Example | What it shows |
|---|---|
| [cli-check-standards](examples/cli-check-standards/) | office standards in a JSON file, `cadcraft check`, a fix with `cadcraft run` |
| [cli-convert-and-plot](examples/cli-convert-and-plot/) | `cadcraft convert` to DWG 2013 and `cadcraft plot` to a PDF at 1:25 |

## Where the apps are

Every app runs in the browser at [getcadcraft.com/use](https://getcadcraft.com/use) and in [CadCraft Studio](https://getcadcraft.com/download#studio) on the desktop. Their source: [CadCraft](https://github.com/getcadcraft/cadcraft) (2D drafting), [PartCraft](https://github.com/getcadcraft/partcraft) (parts and CraftScript), and the rest of the family at [github.com/getcadcraft](https://github.com/getcadcraft).

## Add your own

One folder per example:

```
examples/<slug>/
  README.md        what it does, which app and version, how to run it, what you should see
  <script>         the example itself: .craft, .lsp, or recipe.mjs / recipe.md
  step file        (optional) the input file it needs: a .dxf, .dwg, .ifc, .pdf or .json, small enough to keep here
  screenshot.png   what the finished run looks like
```

`_template/` is an empty example to copy. `node tools/check-examples.mjs` checks every folder (README with the required headings, a script, a screenshot for anything marked `status: ready`). Each example's `version:` line names the release it was last run on; `node tools/check-examples.mjs --release 0.13` also fails any ready example that names an older one. An example that runs on the npm command line keeps that package's version and adds a `checked:` line with the release it was last run at.

Contributions are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md). Everything here is Apache-2.0 unless a folder's README says otherwise.
