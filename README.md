# ngx-gridscan

<a href="https://ngxui.com" target="_blank" style="display: flex;gap: .5rem;align-items: center;cursor: pointer; padding: 0 0 0 0; height: fit-content;">
  <img src="https://ngxui.com/assets/img/ngxui-logo.png" style="width: 64px;height: 64px;">
</a>

This library is part of the NGXUI ecosystem.
View all components at **[https://ngxui.com](https://ngxui.com)**.

`@omnedia/ngx-gridscan` provides a fully GPU‑driven 3D grid scan effect powered by WebGL shaders and optional
post‑processing. It supports dynamic parallax via mouse or gyroscope input and animated scan waves with customizable
behavior.

The component is designed as a highly optimized standalone Angular 22 component, SSR‑safe, zone‑less compatible, and
suitable for backgrounds, hero sections, or interactive UI elements.

## Features

* High‑performance WebGL shader grid effect
* Scan wave animation with pulse, aura, jitter, direction control
* Pointer and gyroscope interaction (optional)
* Optional bloom + chromatic aberration post‑processing
* SSR‑safe and zone‑less compatible
* Standalone Angular 22 component

## Installation

```bash
npm install @omnedia/ngx-gridscan three postprocessing
```

## Usage

Import the component:

```ts
import { NgxGridscanComponent } from '@omnedia/ngx-gridscan';

@Component({
  ...,
  imports: [NgxGridscanComponent],
})
export class ExampleComponent {
}
```

Use it in your template:

```html

<om-gridscan [enablePointer]="true" [scanOnClick]="true" styleClass="custom-gridscan">
  <h1>Hello Gridscan</h1>
</om-gridscan>
```

## How It Works

* **GPU Shader Renderer**: A fullscreen WebGL shader draws the animated grid.
* **Interaction System**: Pointer or gyroscope input adjusts tilt, skew, and parallax.
* **Scan Engine**: Triggered scan waves travel through the shader using custom uniforms.
* **Post‑Processing**: Optional bloom and chromatic aberration applied via `postprocessing`.
* **Smart Lifecycle**: Rendering auto‑pauses when out of view (IntersectionObserver).

## API

```html

<om-gridscan
  [enablePointer]="enablePointer"
  [enableGyro]="enableGyro"
  [scanOnClick]="scanOnClick"
  [sensitivity]="sensitivity"
  [lineThickness]="lineThickness"
  [linesColor]="linesColor"
  [scanColor]="scanColor"
  [scanOpacity]="scanOpacity"
  [gridScale]="gridScale"
  [lineStyle]="lineStyle"
  [lineJitter]="lineJitter"
  [scanDirection]="scanDirection"
  [enablePost]="enablePost"
  [bloomIntensity]="bloomIntensity"
  [bloomThreshold]="bloomThreshold"
  [bloomSmoothing]="bloomSmoothing"
  [chromaticAberration]="chromaticAberration"
  [noiseIntensity]="noiseIntensity"
  [scanGlow]="scanGlow"
  [scanSoftness]="scanSoftness"
  [scanPhaseTaper]="scanPhaseTaper"
  [scanDuration]="scanDuration"
  [scanDelay]="scanDelay"
  [snapBackDelay]="snapBackDelay"
  styleClass="your-custom-class"
  [style]="{ height: '400px' }"
>
</om-gridscan>
```

### Inputs

| Input                 | Type              | Default      | Description                                             |
|-----------------------|-------------------|--------------|---------------------------------------------------------|
| `enablePointer`       | boolean           | `false`      | Enables mouse-based parallax interaction.               |
| `enableGyro`          | boolean           | `false`      | Enables mobile gyroscope-based parallax.                |
| `scanOnClick`         | boolean           | `false`      | Fires a scan pulse when the component is clicked.       |
| `snapBackDelay`       | number            | `250`        | Delay (ms) before parallax resets after pointer leaves. |
| `styleClass`          | string            | `undefined`  | Adds a custom CSS class to the root element.            |
| `style`               | NgxGridscanStyle  | `null`       | Inline styling for the root container.                  |
| `sensitivity`         | number            | `0.55`       | Controls parallax strength (0–1).                       |
| `lineThickness`       | number            | `1`          | Thickness of grid lines.                                |
| `linesColor`          | string            | `'#392e4e'`  | Color of the grid lines.                                |
| `scanColor`           | string            | `'#FF9FFC'`  | Color of the scan pulse.                                |
| `scanOpacity`         | number            | `0.4`        | Opacity of the scan effect.                             |
| `gridScale`           | number            | `0.1`        | Grid density (lower = denser).                          |
| `lineStyle`           | GridScanLineStyle | `'solid'`    | Type of grid line pattern.                              |
| `lineJitter`          | number            | `0.1`        | Random jitter amount on lines (0–1).                    |
| `scanDirection`       | GridScanDirection | `'pingpong'` | Direction in which the scan moves.                      |
| `enablePost`          | boolean           | `true`       | Enables bloom + chromatic aberration postprocessing.    |
| `bloomIntensity`      | number            | `0`          | Bloom glow amount.                                      |
| `bloomThreshold`      | number            | `0`          | Bloom luminance threshold.                              |
| `bloomSmoothing`      | number            | `0`          | Bloom threshold softness.                               |
| `chromaticAberration` | number            | `0.002`      | RGB separation amount.                                  |
| `noiseIntensity`      | number            | `0.01`       | Shader noise intensity.                                 |
| `scanGlow`            | number            | `0.5`        | Strength of scan glow.                                  |
| `scanSoftness`        | number            | `2`          | Softness of the scan’s falloff.                         |
| `scanPhaseTaper`      | number            | `0.9`        | Start/end tapering of scan animation.                   |
| `scanDuration`        | number            | `2.0`        | Time (s) the scan takes to complete one sweep.          |
| `scanDelay`           | number            | `2.0`        | Delay (s) between scan cycles.                          |

## Example

```html

<om-gridscan
  [enablePointer]="true"
  [scanOnClick]="true"
  [enablePost]="true"
  [bloomIntensity]="0.8"
  [chromaticAberration]="0.004"
  styleClass="gridscan-demo"
  [style]="{ height: '500px' }"
>
  <div class="demo-text">Interactive Grid Scan</div>
</om-gridscan>
```

```css
.gridscan-demo {
    border-radius: 12px;
    overflow: hidden;
}

.demo-text {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 2rem;
    font-weight: 600;
    pointer-events: none;
}
```

## Contributing

Contributions are welcome. Open an issue or submit a PR.

## License

MIT
