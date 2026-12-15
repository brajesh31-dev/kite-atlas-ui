# Kite Atlas UI

[![Live atlas](https://img.shields.io/badge/GitHub%20Pages-travel%20folio-425876)](https://brajesh31-dev.github.io/kite-atlas-ui/) [![Release](https://img.shields.io/github/v/release/brajesh31-dev/kite-atlas-ui)](https://github.com/brajesh31-dev/kite-atlas-ui/releases) [![MIT](https://img.shields.io/badge/license-MIT-B58A5A)](LICENSE)

Open a cloth-bound travel folio with pressed paper, die-cut skyline and a blue-glass viewfinder. Drag the viewfinder onto a numbered frame or lock it with the native menu. The glass reveals streets under its lens and a settled trail remains behind it. Nine independent instruments handle distinct trip sketching tasks.

![The blue-glass viewfinder crossing the layered skyline](docs/visuals/folio-relief.png)

[Browser-captured press, travel, contact and settled frames](docs/visuals/folio-phases.png).

## Contents

1. [Travel instruments](#travel-instruments)
2. [Make a travel field note](#make-a-travel-field-note)
3. [Hosted previews and installs](#hosted-previews-and-installs)
4. [Documentation and model limits](#documentation-and-model-limits)

## Travel instruments

| Tool | Demo | Independent scoped package |
| --- | --- | --- |
| Trip montage | [Open](./trip-montage/index.html) | `@brajesh31-dev/kite-atlas-ui-trip-montage` |
| Packing mass | [Open](./packing-mass/index.html) | `@brajesh31-dev/kite-atlas-ui-packing-mass` |
| Zone offset | [Open](./zone-offset/index.html) | `@brajesh31-dev/kite-atlas-ui-zone-offset` |
| Map scale | [Open](./map-scale/index.html) | `@brajesh31-dev/kite-atlas-ui-map-scale` |
| Waypoint bearing | [Open](./waypoint-bearing/index.html) | `@brajesh31-dev/kite-atlas-ui-waypoint-bearing` |
| Seat tally | [Open](./seat-tally/index.html) | `@brajesh31-dev/kite-atlas-ui-seat-tally` |
| Walking estimate | [Open](./walking-estimate/index.html) | `@brajesh31-dev/kite-atlas-ui-walking-estimate` |
| Daylight fit | [Open](./daylight-fit/index.html) | `@brajesh31-dev/kite-atlas-ui-daylight-fit` |
| Fare compare | [Open](./fare-compare/index.html) | `@brajesh31-dev/kite-atlas-ui-fare-compare` |
| Note queue | [Open](./note-queue/index.html) | `@brajesh31-dev/kite-atlas-ui-note-queue` |

`npm ci && npm run build`; serve `dist/` over HTTP. Use only the module you need. No third-party runtime dependencies. Local packaging is distinct from scoped GitHub Packages and public npm.

[Interaction API](docs/INTERACTION.md) · [Accessibility](ACCESSIBILITY.md) · [Architecture](docs/ARCHITECTURE.md) · [Verification](docs/VERIFICATION.md)

Original code and artwork © 2026 Brajesh Kumar · MIT.

![Eight instrument renders captured from the standalone demos](docs/visuals/travel-instruments.png)

## Make a travel field note

🪁 [Open the printable field note](https://brajesh31-dev.github.io/kite-atlas-ui/examples/travel-card/). Set a fictional walk pace and pause time, then compare a separate trip interval with an entered daylight window. You can change either one without writing into the other. An invalid field keeps the note at its last valid value. Restoring the sample intentionally resets both without sending two artificial user events. This does not fetch daylight or route data, or book a trip.

[Example source](examples/travel-card/index.html) · [Integration](docs/INTEGRATION.md) · [Trip math](docs/TRIP-MATH.md).

## Hosted previews and installs

[Open the direct gallery](https://brajesh31-dev.github.io/kite-atlas-ui/) · [Tagged downloads](https://github.com/brajesh31-dev/kite-atlas-ui/releases).

Configure the `@brajesh31-dev` scope to `https://npm.pkg.github.com` and authenticate before installing the umbrella `@brajesh31-dev/kite-atlas-ui@1.0.0` or an independent instrument from the table. A tagged browser archive may be used as a static site, without registry credentials.

## Documentation and model limits

Use [Quickstart](QUICKSTART.md) and the [docs index](docs/README.md) for development and use. See [Support](SUPPORT.md) for reports, [Accessibility](ACCESSIBILITY.md) and [Compatibility](COMPATIBILITY.md) for verification scope, and [Privacy](PRIVACY.md) and [Limits of use](DISCLAIMER.md) before using a real itinerary. No sample gives live advice or guarantees a route, fare, seat, or safe daylight. [Release](RELEASE.md) explains distribution.
