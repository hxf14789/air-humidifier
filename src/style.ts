import { css } from 'lit';

/* Default palette for dark mode. Kept in one place so the HA-theme signal
   (`hass.themes.darkMode`) and the OS preference (`prefers-color-scheme`)
   resolve to the same surface, tile and text colors. Any explicit
   `--mini-humidifier-*` or `--bubble-card-*` theme variable still wins. */
const darkPalette = css`
  --mh-surface-default: #2c2c2e;
  --mh-tile-default: #3a3a3d;
  --mh-tile-shadow-default: 0 2px 8px rgba(0, 0, 0, .35);
  --mh-text-default: #f5f5f5;
  --mh-icon-default: #9fb8d6;
`;

const style = css`
  :host {
    overflow: visible !important;
    display: block;
    color-scheme: light;
    --mh-scale: var(--mini-humidifier-scale, 1);
    --mh-unit: calc(var(--mh-scale) * 40px);
    --mh-name-font-weight: var(--mini-humidifier-name-font-weight, 400);
    --mh-info-font-weight: var(--mini-humidifier-info-font-weight, 300);
    --mh-entity-info-left-offset: 8px;
    --mh-surface-default: #e5e5e5;
    --mh-tile-default: white;
    --mh-tile-shadow-default: 0 2px 8px rgba(0, 0, 0, .04);
    --mh-text-default: #000;
    --mh-icon-default: #44739e;
    --mh-accent-color: var(--mini-humidifier-accent-color, var(--accent-color, #f39c12));
    --mh-text-color: var(--mini-humidifier-base-color, var(--primary-text-color, var(--mh-text-default)));
    --mh-active-color: var(--mh-accent-color);
    --mh-button-color:
      var(--mini-humidifier-button-color,
        var(--paper-item-icon-color, var(--mh-icon-default)));
    --mh-icon-color:
      var(--mini-humidifier-icon-color,
        var(--mini-humidifier-base-color,
          var(--paper-item-icon-color, var(--mh-icon-default))));
    --mh-icon-active-color: var(--state-binary_sensor-active-color, #ffc107);
    --mh-info-opacity: 1;
    --mh-bg-opacity: var(--mini-humidifier-background-opacity, 1);
    /* Bubble Card style card surface: a wide rounded corner and a grey
       background matching a Bubble Card climate card (#e5e5e5 in light mode),
       both overridable from a Home Assistant theme. */
    --mh-card-background:
      var(--mini-humidifier-background-color,
        var(--bubble-card-background-color, var(--mh-surface-default)));
    --mh-border-radius:
      var(--mini-humidifier-border-radius, var(--bubble-card-border-radius, 28px));
    --mh-border-color: var(--mini-humidifier-border-color, transparent);
    --mh-tile-background: var(--mini-humidifier-control-background, var(--mh-tile-default));
    --mh-tile-shadow:
      var(--mini-humidifier-control-shadow, var(--mh-tile-shadow-default));
    color: var(--mh-text-color);
  }
  /* Home Assistant's theme is authoritative when it reports darkMode; the
     media query is the fallback for systems where that flag is unavailable. */
  :host(.mh-dark) {
    color-scheme: dark;
    ${darkPalette}
  }
  @media (prefers-color-scheme: dark) {
    :host(:not(.mh-light)) {
      color-scheme: dark;
      ${darkPalette}
    }
  }
  ha-card.--group {
    box-shadow: none;
  }
  ha-card.--bg {
    --mh-info-opacity: .75;
  }
  ha-card {
    cursor: default;
    display: flex;
    background: transparent;
    overflow: visible;
    padding: 0;
    position: relative;
    color: inherit;
    font-size: calc(var(--mh-unit) * 0.35);
    border: none;
  }
  ha-card:before {
    content: '';
    padding-top: 0px;
    transition: padding-top .5s cubic-bezier(.21,.61,.35,1);
    will-change: padding-top;
  }
  header {
    display: none;
  }
  .mh__bg {
    background: var(--mh-card-background);
    position: absolute;
    top: 0; right: 0; bottom: 0; left: 0;
    overflow: hidden;
    -webkit-transform: translateZ(0);
    transform: translateZ(0);
    opacity: var(--mh-bg-opacity);
    box-shadow: var(--mini-humidifier-box-shadow, none);
    box-sizing: border-box;
    border-radius: var(--mh-border-radius);
    border-width: var(--mini-humidifier-border-width, 0px);
    border-style: solid;
    border-color: var(--mh-border-color);
  }
  ha-card.--group .mh__bg {
    background: none;
  }
  .mh-humidifier {
    align-self: flex-end;
    box-sizing: border-box;
    position: relative;
    padding: 16px 16px 0px 16px;
    transition: padding .25s ease-out;
    width: 100%;
    will-change: padding;
  }
  .flex {
    display: flex;
    display: -ms-flexbox;
    display: -webkit-flex;
    flex-direction: row;
  }
  .mh-humidifier__core {
    position: relative;
    padding-right: 5px;
  }
  .entity__info {
    user-select: none;
    margin-left: var(--mh-entity-info-left-offset);
    flex: 1;
    min-width: 0;
    white-space: nowrap;
  }
  .entity__icon {
    color: var(--mh-icon-color);
    white-space: nowrap;
  }
  .entity__icon[color] {
    color: var(--mh-icon-active-color);
  }
  .entity__icon {
    /* The icon inside is sized by sharedStyle; this is the circle around it.
       Flex centering keeps it on the middle of the tile without relying on
       the text baseline. See #273 for why --mdc-icon-size is the knob. */
    animation: fade-in .25s ease-out;
    background-color: var(--mh-tile-background);
    box-shadow: var(--mh-tile-shadow);
    background-position: center center;
    background-repeat: no-repeat;
    background-size: cover;
    border-radius: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    height: var(--mh-unit);
    width: var(--mh-unit);
    min-width: var(--mh-unit);
    margin-right: calc(var(--mh-unit) / 5);
    position: relative;
    will-change: border-color;
    transition: border-color .25s ease-out;
  }
  .entity__info__name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    line-height: calc(var(--mh-unit) / 2);
    color: var(--mh-text-color);
    font-weight: var(--mh-name-font-weight);
  }
  .entity__secondary_info_icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    color: var(--mh-icon-color);
    height: calc(var(--mh-unit) * .5);
    width: calc(var(--mh-unit) * .5);
    min-width: calc(var(--mh-unit) * .5);
    line-height: 1;
    --mdc-icon-size: calc(var(--mh-unit) * 0.5);
  }
  .entity__secondary_info {
    display: flex;
    align-items: center;
    flex: none;
    line-height: 1;
    gap: calc(var(--mh-unit) * .1);
  }
  .entity__secondary_info ha-relative-time {
    color: #727272;
  }
  .entity__secondary_info__name {
    display: inline-flex;
    align-items: center;
    font-size: calc(var(--mh-unit) * .35);
    font-weight: var(--mh-info-font-weight);
    height: calc(var(--mh-unit) * .5);
    line-height: 1;
  }
  ha-card.--initial .mh-humidifier {
    padding: 16px 16px 5px 16px;
  }
  ha-card.--unavailable .mh-humidifier {
    padding: 16px;
  }
  ha-card.--group .mh-humidifier {
    padding: 2px 0 0 0;
  }  
  .toggle-button {
    width: calc(var(--mh-unit) * .75);
    height: calc(var(--mh-unit) * .75);
    --mdc-icon-button-size: calc(var(--mh-unit) * .75);
    --ha-icon-button-size: calc(var(--mh-unit) * .75);
    --ha-icon-display: flex;
    color: var(--mh-icon-color);
    margin-left: auto;
    margin-top: calc(var(--mh-unit) * -.125);
  }
  .toggle-button.open {
     transform: rotate(180deg);
     color: var(--mh-active-color)
  }
  .wrap {
    display: flex;
    flex-direction: row;
  }
  .bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: calc(var(--mh-unit) * .2);
    margin-top: calc(var(--mh-unit) * -.16);
  }
  .entity__info__name_wrap {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-right: 0;
    max-width: calc(var(--mh-unit) * 5.5);
    /* A flex item will not shrink below its own content unless it is told it
       may, and the name is the part of this row that can afford to - it is
       already drawn with an ellipsis. Without this it holds its full width
       while the controls beside it run off the card. See #265. */
    min-width: 0;
  }
  .--more-info .entity__info__name_wrap {
    cursor: pointer;
  }
  .entity__info__name_wrap.full {
    max-width: 80%;
  }
  .entity__info__name_line {
    display: flex;
    align-items: center;
    gap: calc(var(--mh-unit) * .15);
    min-width: 0;
  }
  .entity__info__name_line mh-indicators {
    flex: none;
  }
  .--unavailable .ctl-wrap {
    margin-left: auto;
    margin-top: auto;
    margin-bottom: auto;
  }
  .--unavailable .ctl-wrap .unavailable {
    margin-left: auto;
    margin-right: 0;
  }
  .--unavailable .entity__info {
    margin-top: auto;
    margin-bottom: auto;
  }
  .mh-toggle_content {
    margin-top: calc(var(--mh-unit) * .05);
  }
  mh-buttons {
    width: 100%;
    justify-content: space-evenly;
    display: flex;
    --ha-icon-display: flex;
  }
  .ctl-wrap {
    /* Grow and shrink from a content basis, not the zero basis a bare
       "flex: 1" gives. With a zero basis the controls only ever get what the
       name leaves, so in a narrow card the slider is squeezed to nothing while
       the name keeps its full width. A content basis makes the two negotiate:
       the name gives first, because it can ellipsize, and the slider keeps a
       share of what is left. */
    flex: 1 1 auto;
    /* And the controls may shrink below their content as well, so the row ends
       at the card's edge instead of painting over the next one (#265). */
    min-width: 0;
    margin-left: auto;
    display: flex;
    flex-direction: row;
  }
  mh-power {
    /* Only the power button gets a white circular tile; the other buttons
       stay flat on the card surface. */
    --mh-button-background: var(--mh-tile-background);
    --mh-button-shadow: var(--mh-tile-shadow);
    margin-left: auto;
    min-width: calc(var(--mh-unit) * .875);
    margin-right: calc(var(--mh-unit) * -0.125);
    --ha-icon-display: flex;
  }
  mh-target-humidity {
    display: flex;
    flex: 1;
    min-width: calc(var(--mh-unit) * 2.5);
  }
`;

export default style;
