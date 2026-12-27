import { css, html, LitElement } from 'lit';
import type { PropertyValues } from 'lit';
import define from '../utils/define';
import type TargetHumidityObject from '../models/targetHumidity';

// Home Assistant has shipped three different `ha-slider` implementations across
// the versions this card supports, and they do not lay out alike:
//
//   HA 2022.11 - 2023.10   @polymer/paper-slider
//   HA 2023.11 - 2025.9    @material/web MdSlider
//   HA 2025.10 and newer   WebAwesome Slider
//
// The first two bring their own height, and the row squeezes them into place.
// The WebAwesome one is a column flexbox whose only sized child is the 4px
// track, packed to the top: stretched the same way, the track lands on top of
// the entity name instead of in the middle of the row.
//
// Detected from the element class rather than from the Home Assistant version,
// because it is the element that changed. `defaultValue` and `withTooltip` come
// from the WebAwesome slider and exist on neither predecessor. If Home
// Assistant ever renames both, this falls back to the legacy layout - wrong,
// but not broken.
let isWebAwesome: boolean | null = null;

const usesWebAwesomeSlider = () => {
  if (isWebAwesome === null) {
    const ctor = customElements.get('ha-slider');
    // Not defined yet: do not answer, and do not cache the guess.
    if (!ctor) return false;
    isWebAwesome = 'defaultValue' in ctor.prototype || 'withTooltip' in ctor.prototype;
  }
  return isWebAwesome;
};

export default class HumidifierTargetHumidity extends LitElement {
  static override get properties() {
    return {
      targetHumidity: { type: Object },
      sliderValue: { type: Number },
    };
  }

  targetHumidity!: TargetHumidityObject;

  sliderValue: number | undefined;

  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    super();
    this.targetHumidity = {} as TargetHumidityObject;
    this.timer = undefined;
  }

  handleChange(e: Event) {
    e.stopPropagation();
    this.sliderValue = (e.target as HTMLInputElement & { value: number }).value;
    const { entity } = this.targetHumidity;
    this.targetHumidity.handleChange(this.sliderValue);

    if (this.timer) clearTimeout(this.timer);

    this.timer = setTimeout(async () => {
      if (this.targetHumidity.entity === entity) {
        this.sliderValue = this.targetHumidity.value;
        this.requestUpdate('sliderValue');
      }
    }, this.targetHumidity.actionTimeout);

    this.requestUpdate('sliderValue');
  }

  get sliderMin() {
    const { min } = this.targetHumidity;
    return typeof min === 'number' ? min : 0;
  }

  get sliderMax() {
    const { max } = this.targetHumidity;
    return typeof max === 'number' ? max : 100;
  }

  get sliderStep() {
    const { step } = this.targetHumidity;
    return typeof step === 'number' ? step : 1;
  }

  /** Fraction of the track travelled by the thumb, used to keep the value
      above the thumb rather than parked in the middle of the slider. */
  get sliderRatio() {
    const min = this.sliderMin;
    const max = this.sliderMax;
    const raw = Number(this.sliderValue);
    const value = Number.isFinite(raw) ? raw : min;
    if (max <= min) return 0;
    return Math.min(1, Math.max(0, (value - min) / (max - min)));
  }

  renderState() {
    if (this.targetHumidity.hideIndicator)
      return html`<div class="mh-target_humidifier__state"></div>`;

    return html`
        <div class="mh-target_humidifier__state">
           <span class='state__value ellipsis'>${this.sliderValue}</span>
           <span class='state__uom ellipsis'>${this.targetHumidity.unit}</span>
        </div>
    `;
  }

  override render() {
    // min/max/step/value are bound as properties, not attributes, on every
    // flavour. On the WebAwesome slider the `value` attribute maps to
    // `defaultValue`, so once the user has dragged the thumb, writing the
    // attribute stops moving it and the card drifts away from the entity state.
    // `pin` and `ignore-bar-touch` belong to paper-slider and are inert on the
    // other two.
    const webAwesome = usesWebAwesomeSlider();

    return html`
      <div
        class='mh-target_humidifier --slider flex ${webAwesome ? 'wa' : 'legacy'}'
        style=${`--mh-slider-ratio: ${this.sliderRatio};`}>
        <ha-slider
          @change=${(e: Event) => this.handleChange(e)}
          @click=${(e: Event) => e.stopPropagation()}
          ?disabled="${this.targetHumidity.disabled}"
          ?pin=${!webAwesome}
          ?ignore-bar-touch=${!webAwesome}
          .min=${this.sliderMin}
          .max=${this.sliderMax}
          .step=${this.sliderStep}
          .value=${Number(this.sliderValue) || this.sliderMin}
          dir=${'ltr'}>
        </ha-slider>
        ${this.renderState()}
      </div>`;
  }

  // Before render, not after. Assigning a reactive property from `updated`
  // schedules a second update for a value that was already known when the
  // first one started, so every state change cost two render passes and lit's
  // development build reported it. `willUpdate` is the hook meant for deriving
  // state from changed properties: the assignment lands in the update that is
  // already running.
  override willUpdate(changedProps: PropertyValues) {
    if (changedProps.has('targetHumidity')) {
      this.sliderValue = this.targetHumidity.value;
    }
  }

  static override get styles() {
    return css`
     :host {
        position: relative;
        box-sizing: border-box;
        min-width: 0;
        font-weight: var(--mh-info-font-weight);
      }
      .mh-target_humidifier.flex {
        position: relative;
        display: flex;
        flex-direction: column-reverse;
        align-items: center;
        height: var(--mh-unit);
        width: 100%;
        --mh-slider-inset: calc(var(--mh-unit) * .3);
      }
      .mh-target_humidifier ha-slider {
        width: 100%;
        line-height: normal;
      }
      /* paper-slider and MdSlider size themselves, so the row lets the slider
         take the space the state row leaves and pulls it back up over it. */
      .mh-target_humidifier.legacy ha-slider {
        flex: 1;
        margin-top: calc(var(--mh-unit) * -.35);
      }
      .mh-target_humidifier.legacy .mh-target_humidifier__state {
        margin-top: calc(var(--mh-unit) * -.1);
      }
      /* The WebAwesome slider has no height of its own, so the row sets one and
         centres the track inside it. Taking the state out of the flex flow
         leaves the slider alone in the row, so its track centre lands exactly
         on the row centre - the same horizontal line as the mode label. */
      .mh-target_humidifier.wa {
        justify-content: center;
        /* ha-slider's own 8px padding plus roughly half a thumb. */
        --mh-slider-inset: calc(8px + var(--mh-unit) * .2);
      }
      .mh-target_humidifier.wa ha-slider {
        flex: 0 0 auto;
        box-sizing: border-box;
        min-width: 0;
        height: calc(var(--mh-unit) * .5);
        /* half a thumb on each side, so it is not clipped at min/max */
        padding: 0 8px;
        justify-content: center;
        margin: 0;
      }
      .mh-target_humidifier.wa .mh-target_humidifier__state {
        position: absolute;
        bottom: calc(50% + var(--mh-unit) * .18);
        /* Absolute left resolves from the row's edge rather than from a
           centred static position, so the same thumb offset needs half the
           value's width subtracted directly. */
        left: clamp(
          0px,
          calc(var(--mh-slider-inset)
            + calc(100% - 2 * var(--mh-slider-inset)) * var(--mh-slider-ratio, .5)
            - var(--mh-unit) * .27),
          calc(100% - var(--mh-unit) * .54)
        );
      }
      .mh-target_humidifier__state {
        position: relative;
        display: flex;
        flex-wrap: nowrap;
        height: calc(var(--mh-unit) * .45);
        /* Relative left percentages resolve against the slider row, so the
           value follows the thumb on paper-slider, MdSlider and WebAwesome
           alike without altering the flex layout; clamp keeps it in bounds. */
        left: clamp(
          calc(var(--mh-unit) * .45 - 50%),
          calc(var(--mh-slider-inset)
            + calc(100% - 2 * var(--mh-slider-inset)) * var(--mh-slider-ratio, .5)
            - 50%),
          calc(50% - var(--mh-unit) * .45)
        );
        pointer-events: none;
      }
     .state__value {
        font-size: calc(var(--mh-unit) * .27);
        line-height: calc(var(--mh-unit) * .475);
        margin: 0px 1px;
     }
     .state__uom {
        font-size: calc(var(--mh-unit) * .22);
        line-height: calc(var(--mh-unit) * .55);
        height: calc(var(--mh-unit) * .475);
        opacity: 0.8;
     }
    `;
  }
}

define('mh-target-humidity', HumidifierTargetHumidity);
