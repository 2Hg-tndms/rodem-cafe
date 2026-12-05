/* @ds-bundle: {"format":4,"namespace":"CoffeeHouseKioskDesignSystem_427d86","components":[{"name":"CategoryRail","sourcePath":"components/catalog/CategoryRail.jsx"},{"name":"CategoryTile","sourcePath":"components/catalog/CategoryTile.jsx"},{"name":"CutoutProductTile","sourcePath":"components/catalog/CutoutProductTile.jsx"},{"name":"ProductCard","sourcePath":"components/catalog/ProductCard.jsx"},{"name":"AddButton","sourcePath":"components/commerce/AddButton.jsx"},{"name":"CountBadge","sourcePath":"components/commerce/CountBadge.jsx"},{"name":"PriceTag","sourcePath":"components/commerce/PriceTag.jsx"},{"name":"QuantityStepper","sourcePath":"components/commerce/QuantityStepper.jsx"},{"name":"FieldLabel","sourcePath":"components/controls/FieldLabel.jsx"},{"name":"OptionChip","sourcePath":"components/controls/OptionChip.jsx"},{"name":"PlaceOrderButton","sourcePath":"components/controls/PlaceOrderButton.jsx"},{"name":"SearchField","sourcePath":"components/controls/SearchField.jsx"},{"name":"SizeOption","sourcePath":"components/controls/SizeOption.jsx"},{"name":"Icon","sourcePath":"components/icon/Icon.jsx"},{"name":"BackToMenu","sourcePath":"components/navigation/BackToMenu.jsx"},{"name":"OrderStatusButton","sourcePath":"components/navigation/OrderStatusButton.jsx"},{"name":"CartLineItem","sourcePath":"components/order/CartLineItem.jsx"},{"name":"SlideToClose","sourcePath":"components/order/SlideToClose.jsx"},{"name":"StatusStep","sourcePath":"components/order/StatusStep.jsx"},{"name":"SummaryRow","sourcePath":"components/order/SummaryRow.jsx"}],"sourceHashes":{"components/catalog/CategoryRail.jsx":"fcdc53caed15","components/catalog/CategoryTile.jsx":"f0031e74f5aa","components/catalog/CutoutProductTile.jsx":"8ed93447ae08","components/catalog/ProductCard.jsx":"eba25c3d26bd","components/commerce/AddButton.jsx":"3f7f9af070f0","components/commerce/CountBadge.jsx":"7c71be2c0374","components/commerce/PriceTag.jsx":"a80d86f26664","components/commerce/QuantityStepper.jsx":"b72cf244dba6","components/controls/FieldLabel.jsx":"cc1e709a490f","components/controls/OptionChip.jsx":"16c7bb837133","components/controls/PlaceOrderButton.jsx":"69f6b6eb6863","components/controls/SearchField.jsx":"1ba3b969568e","components/controls/SizeOption.jsx":"ed6a3ee8aa7f","components/icon/Icon.jsx":"a550113609ea","components/navigation/BackToMenu.jsx":"2156aa8767f7","components/navigation/OrderStatusButton.jsx":"66d9029713d2","components/order/CartLineItem.jsx":"6d8311375a25","components/order/SlideToClose.jsx":"54cc1730786a","components/order/StatusStep.jsx":"98fcf8fca96e","components/order/SummaryRow.jsx":"cd4b2a9e810d","ui_kits/kiosk/DetailScreen.jsx":"f716ba9a6070","ui_kits/kiosk/MenuScreen.jsx":"8025c0e323ac","ui_kits/kiosk/OrderPanel.jsx":"5c158d1357ba","ui_kits/kiosk/data.js":"987b982faea5"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.CoffeeHouseKioskDesignSystem_427d86 = window.CoffeeHouseKioskDesignSystem_427d86 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/commerce/CountBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: "Items" — terracotta circle with a Rosarivo numeral. 38px in headers and cart rows, 64px on the slide-to-close handle. */
function CountBadge({
  count = 2,
  size = 38,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "grid",
      placeItems: "center",
      flex: "none",
      width: size,
      height: size,
      borderRadius: "var(--radius-round)",
      background: "var(--accent-soft)",
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: size >= 64 ? "var(--display-panel)" : "var(--num-price)",
      lineHeight: "var(--lh-tight)",
      color: "var(--text-on-brand)",
      ...style
    }
  }), count);
}
Object.assign(__ds_scope, { CountBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/CountBadge.jsx", error: String((e && e.message) || e) }); }

// components/controls/FieldLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: "SIZE" / "EXTRA" / "MILK TYPE" — Rosarivo 14, --ink-40, already uppercase in the source. */
function FieldLabel({
  children,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "block",
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--size-label)",
      lineHeight: "var(--lh-body)",
      color: "var(--text-label)",
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { FieldLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/FieldLabel.jsx", error: String((e && e.message) || e) }); }

// components/controls/OptionChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: 127x40, radius 30. Selected = beige with inset 2px --ink-plum; unselected = white. */
function OptionChip({
  label = "SUGAR",
  selected = false,
  onClick,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    "aria-pressed": selected
  }, rest, {
    style: {
      minWidth: 127,
      height: 40,
      padding: "0 22px",
      border: "none",
      cursor: "pointer",
      flex: "none",
      borderRadius: "var(--radius-card)",
      background: selected ? "var(--surface-selected)" : "var(--white)",
      boxShadow: selected ? "inset 0 0 0 2px var(--stroke-plum), var(--shadow-raised)" : "var(--shadow-raised)",
      transition: "background var(--dur) var(--ease)",
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--size-ui)",
      lineHeight: "var(--lh-body)",
      color: "var(--ink)",
      ...style
    }
  }), label);
}
Object.assign(__ds_scope, { OptionChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/OptionChip.jsx", error: String((e && e.message) || e) }); }

// components/controls/PlaceOrderButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: 272x77, radius 50, --accent-soft, Rosarivo 20 white. The only filled CTA in the file. */
function PlaceOrderButton({
  label = "PLACE ORDER",
  onClick,
  width = 272,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick
  }, rest, {
    style: {
      width,
      height: 77,
      border: "none",
      cursor: "pointer",
      borderRadius: "var(--radius-pill)",
      background: "var(--accent-soft)",
      transition: "background var(--dur) var(--ease)",
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--size-ui)",
      lineHeight: "var(--lh-tight)",
      color: "var(--text-on-brand)",
      ...style
    }
  }), label);
}
Object.assign(__ds_scope, { PlaceOrderButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/PlaceOrderButton.jsx", error: String((e && e.message) || e) }); }

// components/icon/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Glyph geometry extracted verbatim from Coffee House Kiosk.fig (assets/icons/*.svg).
   Inlined rather than referenced so the icons tint with currentColor and need no network. */
const GLYPHS = {
  "arrow-left": {
    viewBox: "0 0 53 33",
    body: "<path d=\"M 53 16.5 C 53 16.014 52.801 15.548 52.446 15.204 C 52.091 14.86 51.609 14.667 51.107 14.667 L 6.465 14.667 L 18.378 3.133 C 18.554 2.963 18.694 2.76 18.789 2.538 C 18.884 2.315 18.933 2.076 18.933 1.835 C 18.933 1.594 18.884 1.356 18.789 1.133 C 18.694 0.91 18.554 0.708 18.378 0.538 C 18.202 0.367 17.993 0.232 17.763 0.14 C 17.533 0.047 17.287 0 17.038 0 C 16.789 0 16.543 0.047 16.313 0.14 C 16.083 0.232 15.874 0.367 15.698 0.538 L 0.556 15.202 C 0.38 15.372 0.24 15.575 0.145 15.797 C 0.049 16.02 0 16.259 0 16.5 C 0 16.741 0.049 16.98 0.145 17.203 C 0.24 17.425 0.38 17.628 0.556 17.798 L 15.698 32.462 C 15.874 32.633 16.083 32.768 16.313 32.86 C 16.543 32.953 16.789 33 17.038 33 C 17.287 33 17.533 32.953 17.763 32.86 C 17.993 32.768 18.202 32.633 18.378 32.462 C 18.554 32.292 18.694 32.09 18.789 31.867 C 18.884 31.644 18.933 31.406 18.933 31.165 C 18.933 30.924 18.884 30.685 18.789 30.462 C 18.694 30.24 18.554 30.037 18.378 29.867 L 6.465 18.333 L 51.107 18.333 C 51.609 18.333 52.091 18.14 52.446 17.796 C 52.801 17.452 53 16.986 53 16.5 Z\" fill=\"currentColor\" fill-rule=\"evenodd\"></path>"
  },
  "check": {
    viewBox: "0 0 16 12",
    body: "<path d=\"M 1.086 5.366 C 0.515 4.766 -0.435 4.742 -1.034 5.314 C -1.634 5.885 -1.658 6.835 -1.086 7.434 L 1.086 5.366 Z M 5.333 12 L 4.247 13.034 C 4.536 13.338 4.94 13.507 5.359 13.5 C 5.779 13.493 6.176 13.31 6.454 12.997 L 5.333 12 Z M 17.121 0.997 C 17.671 0.377 17.616 -0.571 16.997 -1.121 C 16.377 -1.671 15.429 -1.616 14.879 -0.997 L 17.121 0.997 Z M -1.086 7.434 L 4.247 13.034 L 6.42 10.966 L 1.086 5.366 L -1.086 7.434 Z M 6.454 12.997 L 17.121 0.997 L 14.879 -0.997 L 4.212 11.003 L 6.454 12.997 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path>"
  },
  "chevron-right": {
    viewBox: "0 0 22 11",
    body: "<path d=\"M -1.061 9.939 C -1.646 10.525 -1.646 11.475 -1.061 12.061 C -0.475 12.646 0.475 12.646 1.061 12.061 L -1.061 9.939 Z M 11 0 L 12.061 -1.061 C 11.475 -1.646 10.525 -1.646 9.939 -1.061 L 11 0 Z M 20.939 12.061 C 21.525 12.646 22.475 12.646 23.061 12.061 C 23.646 11.475 23.646 10.525 23.061 9.939 L 20.939 12.061 Z M 1.061 12.061 L 12.061 1.061 L 9.939 -1.061 L -1.061 9.939 L 1.061 12.061 Z M 9.939 1.061 L 20.939 12.061 L 23.061 9.939 L 12.061 -1.061 L 9.939 1.061 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path>"
  },
  "chevron-up": {
    viewBox: "0 0 24 12",
    body: "<path d=\"M -1.768 10.232 C -2.744 11.209 -2.744 12.791 -1.768 13.768 C -0.791 14.744 0.791 14.744 1.768 13.768 L -1.768 10.232 Z M 12 0 L 13.768 -1.768 C 13.299 -2.237 12.663 -2.5 12 -2.5 C 11.337 -2.5 10.701 -2.237 10.232 -1.768 L 12 0 Z M 22.232 13.768 C 23.209 14.744 24.791 14.744 25.768 13.768 C 26.744 12.791 26.744 11.209 25.768 10.232 L 22.232 13.768 Z M 1.768 13.768 L 13.768 1.768 L 10.232 -1.768 L -1.768 10.232 L 1.768 13.768 Z M 10.232 1.768 L 22.232 13.768 L 25.768 10.232 L 13.768 -1.768 L 10.232 1.768 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path>"
  },
  "cup-category": {
    viewBox: "0 0 61 50",
    body: "<path d=\"M 23.757 7.773 C 26.22 7.702 28.6 6.854 30.561 5.348 L 30.532 5.369 C 32.706 3.798 35.295 2.918 37.968 2.84 L 37.989 2.84 C 39.351 2.689 40.728 2.779 42.06 3.107 L 41.979 3.09 C 42.989 3.382 43.536 3.819 43.618 4.402 C 43.742 4.95 43.453 5.397 42.751 5.744 C 41.941 6.129 41.065 6.351 40.171 6.398 L 40.152 6.398 C 39.117 6.62 38.039 6.483 37.091 6.011 L 37.118 6.023 C 36.855 5.894 36.621 5.713 36.431 5.489 C 36.24 5.266 36.097 5.006 36.009 4.725 L 36.005 4.711 C 34.973 4.794 34.323 5.023 34.056 5.398 C 33.811 5.696 33.69 6.079 33.718 6.465 L 33.718 6.461 C 33.841 7.044 34.502 7.565 35.699 8.023 C 36.698 8.34 37.846 8.523 39.035 8.523 C 39.626 8.523 40.208 8.477 40.773 8.392 L 40.709 8.4 L 40.776 8.4 C 42.611 8.4 44.316 7.827 45.722 6.852 L 45.693 6.871 C 46.098 6.554 46.411 6.134 46.601 5.654 C 46.791 5.174 46.85 4.651 46.772 4.14 L 46.775 4.157 C 46.527 2.907 45.486 1.856 43.651 1.005 C 41.145 0.064 38.444 -0.222 35.798 0.171 L 35.885 0.161 C 31.595 0.572 28.862 1.488 27.686 2.909 C 26.064 4.513 23.883 5.411 21.612 5.407 L 21.523 5.407 L 21.528 5.407 C 20.592 5.552 19.635 5.485 18.728 5.209 L 18.774 5.221 C 18.497 5.152 18.241 5.015 18.031 4.82 C 17.821 4.626 17.662 4.381 17.57 4.109 L 17.566 4.096 C 17.545 3.878 17.597 3.658 17.713 3.473 C 17.83 3.287 18.004 3.146 18.208 3.071 L 18.214 3.069 C 18.728 2.832 19.327 2.665 19.955 2.603 L 19.977 2.6 C 20.646 2.558 21.317 2.592 21.978 2.703 L 21.926 2.696 C 22.512 2.771 23.047 2.915 23.546 3.123 L 23.503 3.109 C 23.73 3.026 23.932 2.886 24.089 2.7 L 24.091 2.698 C 24.143 2.632 24.178 2.555 24.194 2.473 C 24.21 2.391 24.207 2.306 24.184 2.225 L 24.184 2.23 C 24.061 1.771 23.607 1.448 22.824 1.261 C 21.875 1.058 20.901 1.007 19.936 1.109 L 19.975 1.105 C 17.83 1.313 16.581 1.792 16.23 2.542 C 15.914 3.093 15.773 3.728 15.826 4.363 L 15.826 4.352 C 16.007 4.988 16.338 5.569 16.791 6.046 C 17.244 6.523 17.806 6.882 18.427 7.092 L 18.456 7.1 C 19.614 7.588 20.958 7.871 22.37 7.871 C 22.855 7.871 23.332 7.838 23.798 7.773 L 23.745 7.779 L 23.757 7.773 Z M 52.782 17.643 C 51.461 17.975 50.037 18.267 48.511 18.518 C 46.984 18.77 45.376 18.975 43.684 19.135 C 41.993 19.302 40.198 19.438 38.3 19.545 C 36.403 19.652 34.443 19.704 32.421 19.702 C 30.317 19.702 28.316 19.65 26.418 19.545 C 24.52 19.441 22.715 19.295 21.003 19.108 C 19.291 18.92 17.672 18.702 16.146 18.454 C 14.62 18.205 13.196 17.932 11.875 17.633 C 9.897 17.169 7.972 16.498 6.132 15.631 L 6.311 15.708 C 5.272 15.264 4.361 14.564 3.661 13.671 L 3.65 13.656 C 3.888 15.462 4.201 17.037 4.608 18.577 L 4.548 18.31 C 5.023 20.154 5.5 21.643 6.047 23.097 L 5.942 22.779 C 5.311 23.162 4.716 23.605 4.166 24.099 L 4.177 24.089 C 3.613 24.597 3.092 25.152 2.618 25.747 L 2.597 25.774 C 1.702 26.89 1.02 28.165 0.587 29.532 L 0.564 29.616 C 0.149 30.943 -0.039 32.331 0.007 33.722 L 0.007 33.703 C 0.079 35.09 0.471 36.372 1.111 37.49 L 1.09 37.449 C 1.75 38.585 2.61 39.591 3.628 40.415 L 3.648 40.432 C 4.643 41.245 5.803 41.828 7.046 42.138 L 7.106 42.15 C 8.39 42.425 9.716 42.432 11.003 42.171 L 10.942 42.182 C 11.557 42.082 12.108 41.917 12.628 41.696 L 12.581 41.715 C 13.138 41.486 13.684 41.288 14.22 41.121 L 14.154 41.121 C 13.088 41.123 12.031 40.925 11.037 40.538 L 11.096 40.559 C 10.051 40.141 9.073 39.567 8.196 38.857 L 8.217 38.874 C 7.247 38.14 6.408 37.245 5.735 36.228 L 5.711 36.188 C 5.031 35.152 4.598 33.971 4.445 32.738 L 4.441 32.699 C 4.19 31.539 4.194 30.337 4.451 29.178 L 4.441 29.232 C 4.701 28.093 5.169 27.013 5.822 26.047 L 5.801 26.078 C 5.966 25.912 6.121 25.746 6.266 25.58 C 6.41 25.415 6.565 25.249 6.73 25.083 C 7.102 26.041 7.504 26.978 7.936 27.893 C 8.368 28.808 8.836 29.704 9.34 30.58 C 10.329 32.12 11.34 33.609 12.372 35.045 C 13.404 36.481 14.435 37.925 15.465 39.378 C 15.853 40.098 16.239 40.963 16.565 41.859 L 16.61 42 C 16.872 42.702 17.118 43.561 17.302 44.442 L 17.322 44.561 C 18.018 45.511 18.836 46.319 19.765 46.979 L 19.798 47.002 C 20.722 47.652 21.79 48.183 22.933 48.542 L 23.016 48.565 C 24.281 49.021 25.782 49.402 27.33 49.64 L 27.469 49.656 C 28.856 49.875 30.456 50 32.085 50 L 32.419 50 C 34.075 49.998 35.728 49.865 37.363 49.6 L 37.184 49.623 C 38.829 49.374 40.449 48.978 42.024 48.44 L 41.826 48.498 C 42.929 48.132 43.974 47.608 44.929 46.942 L 44.888 46.969 C 45.828 46.306 46.646 45.483 47.307 44.538 L 47.328 44.507 L 47.514 44.507 C 47.679 43.757 47.895 42.924 48.162 42.009 C 48.469 40.975 48.837 40.086 49.283 39.244 L 49.244 39.323 C 50.233 37.867 51.244 36.43 52.276 35.013 C 53.308 33.597 54.34 32.098 55.371 30.518 C 56.713 28.074 57.829 25.51 58.707 22.86 L 58.804 22.524 C 59.722 19.775 60.436 16.962 60.942 14.106 L 61 13.719 C 60.257 14.628 59.322 15.357 58.263 15.854 L 58.215 15.875 C 56.531 16.686 54.751 17.275 52.918 17.627 L 52.778 17.65 L 52.782 17.643 Z M 11.877 13.331 C 13.198 13.663 14.622 13.955 16.148 14.206 C 17.674 14.457 19.283 14.663 20.974 14.823 C 22.666 14.989 24.45 15.114 26.327 15.198 C 28.204 15.281 30.17 15.323 32.225 15.323 C 34.329 15.323 36.32 15.281 38.197 15.198 C 40.074 15.114 41.859 14.989 43.55 14.823 C 45.241 14.656 46.84 14.438 48.346 14.169 C 49.851 13.899 51.284 13.618 52.646 13.325 C 54.882 12.842 57.04 12.043 59.055 10.95 L 58.927 11.015 C 60.309 10.183 61 9.35 61 8.517 C 60.984 8.174 60.896 7.838 60.742 7.532 C 60.589 7.226 60.372 6.956 60.108 6.74 L 60.104 6.736 C 59.361 6.089 58.511 5.578 57.594 5.225 L 57.536 5.207 C 57.784 5.379 57.988 5.598 58.141 5.852 L 58.147 5.861 C 58.307 6.112 58.393 6.405 58.395 6.704 C 58.395 7.579 57.756 8.37 56.477 9.077 C 54.817 9.915 52.891 10.583 50.87 10.988 L 50.724 11.013 C 48.33 11.512 45.608 11.94 42.555 12.294 C 39.644 12.633 36.271 12.827 32.853 12.827 L 32.384 12.825 L 32.409 12.825 L 32.072 12.825 C 28.65 12.825 25.268 12.644 21.938 12.29 L 22.353 12.325 C 19.446 12.04 16.557 11.592 13.7 10.985 L 14.216 11.077 C 12.213 10.635 10.273 9.941 8.442 9.013 L 8.582 9.077 C 7.303 8.37 6.664 7.6 6.664 6.767 L 6.664 6.765 C 6.664 6.375 6.767 6.011 6.949 5.696 L 6.943 5.707 C 7.205 5.298 7.546 4.963 7.946 4.715 L 7.961 4.707 C 6.687 5.176 5.47 5.787 4.332 6.529 L 4.404 6.486 C 3.7 6.902 3.227 7.65 3.198 8.513 L 3.198 8.517 C 3.281 9.392 4.034 10.245 5.457 11.077 C 7.308 12.065 9.453 12.846 11.714 13.308 L 11.868 13.335 L 11.877 13.331 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path>"
  },
  "cup-size-filled": {
    viewBox: "0 0 37 41",
    body: "<path d=\"M 8.222 41 L 28.778 41 C 29.272 41 29.751 40.822 30.124 40.499 C 30.498 40.176 30.743 39.729 30.813 39.241 L 34.671 12.3 L 37 12.3 L 37 8.2 L 34.159 8.2 L 30.615 1.134 C 30.445 0.793 30.183 0.506 29.858 0.306 C 29.534 0.106 29.16 0 28.778 0 L 8.222 0 C 7.443 0 6.732 0.439 6.383 1.134 L 2.841 8.2 L 0 8.2 L 0 12.3 L 2.329 12.3 L 6.187 39.241 C 6.257 39.729 6.502 40.176 6.876 40.499 C 7.249 40.822 7.728 41 8.222 41 L 8.222 41 Z M 29.637 18.45 L 7.363 18.45 L 6.481 12.3 L 30.517 12.3 L 29.637 18.45 Z M 10.004 36.9 L 9.123 30.75 L 27.875 30.75 L 26.994 36.9 L 10.004 36.9 L 10.004 36.9 Z M 9.493 4.1 L 27.507 4.1 L 29.563 8.2 L 7.437 8.2 L 9.493 4.1 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path>"
  },
  "cup-size-outline": {
    viewBox: "0 0 44 49",
    body: "<path d=\"M 9.778 49 L 34.222 49 C 34.81 49 35.379 48.788 35.823 48.401 C 36.268 48.015 36.559 47.481 36.642 46.898 L 41.23 14.7 L 44 14.7 L 44 9.8 L 40.622 9.8 L 36.408 1.355 C 36.205 0.948 35.893 0.605 35.507 0.366 C 35.121 0.126 34.676 0 34.222 0 L 9.778 0 C 8.851 0 8.006 0.524 7.59 1.355 L 3.378 9.8 L 0 9.8 L 0 14.7 L 2.77 14.7 L 7.358 46.898 C 7.441 47.481 7.732 48.015 8.177 48.401 C 8.621 48.788 9.19 49 9.778 49 L 9.778 49 Z M 35.244 22.05 L 8.756 22.05 L 7.707 14.7 L 36.29 14.7 L 35.244 22.05 Z M 11.897 44.1 L 10.848 36.75 L 33.149 36.75 L 32.1 44.1 L 11.897 44.1 L 11.897 44.1 Z M 11.288 4.9 L 32.712 4.9 L 35.156 9.8 L 8.844 9.8 L 11.288 4.9 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path>"
  },
  "dotted-circle": {
    viewBox: "0 0 59 59",
    body: "<path d=\"M 17.75 3.964 C 17.75 2.307 16.407 0.964 14.75 0.964 C 13.093 0.964 11.75 2.307 11.75 3.964 L 17.75 3.964 Z M 11.75 3.997 C 11.75 5.654 13.093 6.997 14.75 6.997 C 16.407 6.997 17.75 5.654 17.75 3.997 L 11.75 3.997 Z M 6.966 14.742 C 6.966 13.085 5.623 11.742 3.966 11.742 C 2.309 11.742 0.966 13.085 0.966 14.742 L 6.966 14.742 Z M 0.966 14.775 C 0.966 16.431 2.309 17.775 3.966 17.775 C 5.623 17.775 6.966 16.431 6.966 14.775 L 0.966 14.775 Z M 3 29.484 C 3 27.827 1.657 26.484 0 26.484 C -1.657 26.484 -3 27.827 -3 29.484 L 3 29.484 Z M -3 29.516 C -3 31.173 -1.657 32.516 0 32.516 C 1.657 32.516 3 31.173 3 29.516 L -3 29.516 Z M 6.966 44.225 C 6.966 42.569 5.623 41.225 3.966 41.225 C 2.309 41.225 0.966 42.569 0.966 44.225 L 6.966 44.225 Z M 0.966 44.258 C 0.966 45.915 2.309 47.258 3.966 47.258 C 5.623 47.258 6.966 45.915 6.966 44.258 L 0.966 44.258 Z M 17.75 55.003 C 17.75 53.346 16.407 52.003 14.75 52.003 C 13.093 52.003 11.75 53.346 11.75 55.003 L 17.75 55.003 Z M 11.75 55.036 C 11.75 56.693 13.093 58.036 14.75 58.036 C 16.407 58.036 17.75 56.693 17.75 55.036 L 11.75 55.036 Z M 32.5 58.967 C 32.5 57.31 31.157 55.967 29.5 55.967 C 27.843 55.967 26.5 57.31 26.5 58.967 L 32.5 58.967 Z M 26.5 59 C 26.5 60.657 27.843 62 29.5 62 C 31.157 62 32.5 60.657 32.5 59 L 26.5 59 Z M 47.25 55.003 C 47.25 53.346 45.907 52.003 44.25 52.003 C 42.593 52.003 41.25 53.346 41.25 55.003 L 47.25 55.003 Z M 41.25 55.036 C 41.25 56.693 42.593 58.036 44.25 58.036 C 45.907 58.036 47.25 56.693 47.25 55.036 L 41.25 55.036 Z M 58.034 44.225 C 58.034 42.569 56.691 41.225 55.034 41.225 C 53.377 41.225 52.034 42.569 52.034 44.225 L 58.034 44.225 Z M 52.034 44.258 C 52.034 45.915 53.377 47.258 55.034 47.258 C 56.691 47.258 58.034 45.915 58.034 44.258 L 52.034 44.258 Z M 62 29.484 C 62 27.827 60.657 26.484 59 26.484 C 57.343 26.484 56 27.827 56 29.484 L 62 29.484 Z M 56 29.516 C 56 31.173 57.343 32.516 59 32.516 C 60.657 32.516 62 31.173 62 29.516 L 56 29.516 Z M 58.034 14.742 C 58.034 13.085 56.691 11.742 55.034 11.742 C 53.377 11.742 52.034 13.085 52.034 14.742 L 58.034 14.742 Z M 52.034 14.775 C 52.034 16.431 53.377 17.775 55.034 17.775 C 56.691 17.775 58.034 16.431 58.034 14.775 L 52.034 14.775 Z M 47.25 3.964 C 47.25 2.307 45.907 0.964 44.25 0.964 C 42.593 0.964 41.25 2.307 41.25 3.964 L 47.25 3.964 Z M 41.25 3.997 C 41.25 5.654 42.593 6.997 44.25 6.997 C 45.907 6.997 47.25 5.654 47.25 3.997 L 41.25 3.997 Z M 32.5 0 C 32.5 -1.657 31.157 -3 29.5 -3 C 27.843 -3 26.5 -1.657 26.5 0 L 32.5 0 Z M 26.5 0.033 C 26.5 1.69 27.843 3.033 29.5 3.033 C 31.157 3.033 32.5 1.69 32.5 0.033 L 26.5 0.033 Z M 11.75 3.964 L 11.75 3.997 L 17.75 3.997 L 17.75 3.964 L 11.75 3.964 Z M 0.966 14.742 L 0.966 14.775 L 6.966 14.775 L 6.966 14.742 L 0.966 14.742 Z M -3 29.484 L -3 29.516 L 3 29.516 L 3 29.484 L -3 29.484 Z M 0.966 44.225 L 0.966 44.258 L 6.966 44.258 L 6.966 44.225 L 0.966 44.225 Z M 11.75 55.003 L 11.75 55.036 L 17.75 55.036 L 17.75 55.003 L 11.75 55.003 Z M 26.5 58.967 L 26.5 59 L 32.5 59 L 32.5 58.967 L 26.5 58.967 Z M 41.25 55.003 L 41.25 55.036 L 47.25 55.036 L 47.25 55.003 L 41.25 55.003 Z M 52.034 44.225 L 52.034 44.258 L 58.034 44.258 L 58.034 44.225 L 52.034 44.225 Z M 56 29.484 L 56 29.516 L 62 29.516 L 62 29.484 L 56 29.484 Z M 52.034 14.742 L 52.034 14.775 L 58.034 14.775 L 58.034 14.742 L 52.034 14.742 Z M 41.25 3.964 L 41.25 3.997 L 47.25 3.997 L 47.25 3.964 L 41.25 3.964 Z M 26.5 0 L 26.5 0.033 L 32.5 0.033 L 32.5 0 L 26.5 0 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path>"
  },
  "plus-badge": {
    viewBox: "0 0 46 46",
    body: "<path d=\"M 5.75 0 C 4.225 0 2.762 0.606 1.684 1.684 C 0.606 2.762 0 4.225 0 5.75 L 0 40.25 C 0 41.775 0.606 43.238 1.684 44.316 C 2.762 45.394 4.225 46 5.75 46 L 40.25 46 C 41.775 46 43.238 45.394 44.316 44.316 C 45.394 43.238 46 41.775 46 40.25 L 46 5.75 C 46 4.225 45.394 2.762 44.316 1.684 C 43.238 0.606 41.775 0 40.25 0 L 5.75 0 Z M 24.438 12.938 L 24.438 21.563 L 33.063 21.563 C 33.444 21.563 33.809 21.714 34.079 21.984 C 34.349 22.253 34.5 22.619 34.5 23 C 34.5 23.381 34.349 23.747 34.079 24.016 C 33.809 24.286 33.444 24.438 33.063 24.438 L 24.438 24.438 L 24.438 33.063 C 24.438 33.444 24.286 33.809 24.016 34.079 C 23.747 34.349 23.381 34.5 23 34.5 C 22.619 34.5 22.253 34.349 21.984 34.079 C 21.714 33.809 21.563 33.444 21.563 33.063 L 21.563 24.438 L 12.938 24.438 C 12.556 24.438 12.191 24.286 11.921 24.016 C 11.651 23.747 11.5 23.381 11.5 23 C 11.5 22.619 11.651 22.253 11.921 21.984 C 12.191 21.714 12.556 21.563 12.938 21.563 L 21.563 21.563 L 21.563 12.938 C 21.563 12.556 21.714 12.191 21.984 11.921 C 22.253 11.651 22.619 11.5 23 11.5 C 23.381 11.5 23.747 11.651 24.016 11.921 C 24.286 12.191 24.438 12.556 24.438 12.938 L 24.438 12.938 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path>"
  },
  "plus-small": {
    viewBox: "0 0 16 16",
    body: "<path d=\"M 15 7 L 9 7 L 9 1 C 9 0.735 8.895 0.48 8.707 0.293 C 8.52 0.105 8.265 0 8 0 C 7.735 0 7.48 0.105 7.293 0.293 C 7.105 0.48 7 0.735 7 1 L 7 7 L 1 7 C 0.735 7 0.48 7.105 0.293 7.293 C 0.105 7.48 0 7.735 0 8 C 0 8.265 0.105 8.52 0.293 8.707 C 0.48 8.895 0.735 9 1 9 L 7 9 L 7 15 C 7 15.265 7.105 15.52 7.293 15.707 C 7.48 15.895 7.735 16 8 16 C 8.265 16 8.52 15.895 8.707 15.707 C 8.895 15.52 9 15.265 9 15 L 9 9 L 15 9 C 15.265 9 15.52 8.895 15.707 8.707 C 15.895 8.52 16 8.265 16 8 C 16 7.735 15.895 7.48 15.707 7.293 C 15.52 7.105 15.265 7 15 7 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path>"
  },
  "search": {
    viewBox: "0 0 32 33",
    body: "<path d=\"M 20.723 3.58 C 22.691 5.56 23.923 8.16 24.212 10.944 C 24.501 13.728 23.831 16.527 22.313 18.874 C 22.578 19.096 22.799 19.34 23.108 19.562 C 23.55 19.917 24.146 20.361 24.897 20.872 C 25.648 21.405 26.133 21.737 26.354 21.915 C 27.282 22.603 27.966 23.18 28.43 23.646 C 29.136 24.357 29.755 25.089 30.285 25.866 C 30.837 26.643 31.256 27.398 31.587 28.175 C 31.897 28.952 32.051 29.684 31.985 30.395 C 31.941 31.105 31.676 31.704 31.19 32.193 C 30.704 32.681 30.108 32.947 29.401 32.992 C 28.717 33.036 27.966 32.903 27.215 32.57 C 26.442 32.259 25.67 31.815 24.919 31.26 C 24.146 30.728 23.417 30.106 22.711 29.396 C 22.247 28.93 21.673 28.241 21.01 27.331 C 20.79 27.043 20.458 26.554 19.973 25.866 C 19.487 25.156 19.089 24.601 18.736 24.135 C 18.383 23.691 18.096 23.358 17.764 23.025 C 15.473 24.231 12.857 24.671 10.3 24.28 C 7.742 23.888 5.375 22.687 3.544 20.85 C -1.181 16.077 -1.181 8.33 3.544 3.58 C 4.672 2.445 6.011 1.545 7.484 0.93 C 8.958 0.316 10.538 0 12.134 0 C 13.729 0 15.309 0.316 16.783 0.93 C 18.257 1.545 19.596 2.445 20.723 3.58 L 20.723 3.58 Z M 17.61 17.697 C 19.052 16.237 19.862 14.262 19.862 12.204 C 19.862 10.145 19.052 8.17 17.61 6.71 C 16.893 5.987 16.041 5.413 15.103 5.022 C 14.166 4.631 13.16 4.429 12.145 4.429 C 11.129 4.429 10.124 4.631 9.186 5.022 C 8.248 5.413 7.397 5.987 6.68 6.71 C 5.961 7.43 5.39 8.287 5.001 9.229 C 4.612 10.172 4.411 11.183 4.411 12.204 C 4.411 13.224 4.612 14.235 5.001 15.178 C 5.39 16.121 5.961 16.977 6.68 17.697 C 7.397 18.42 8.248 18.994 9.186 19.385 C 10.124 19.776 11.129 19.978 12.145 19.978 C 13.16 19.978 14.166 19.776 15.103 19.385 C 16.041 18.994 16.893 18.42 17.61 17.697 L 17.61 17.697 Z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path>"
  },
  "service-bell": {
    viewBox: "0 0 48 38",
    body: "<path d=\"M 45.6 26.125 C 45.6 15.141 37.183 6.078 26.4 4.89 L 26.4 0 L 21.6 0 L 21.6 4.89 C 10.817 6.078 2.4 15.141 2.4 26.125 L 2.4 30.875 L 45.6 30.875 L 45.6 26.125 Z M 0 33.25 L 48 33.25 L 48 38 L 0 38 L 0 33.25 Z\" fill-rule=\"nonzero\"></path>"
  }
};
function Icon({
  name,
  size = 24,
  width,
  height,
  color = "var(--icon-primary)",
  flip = false,
  rotate = 0,
  title,
  style = {},
  ...rest
}) {
  const g = GLYPHS[name];
  if (!g) return null;
  const w = width ?? size,
    h = height ?? size;
  return /*#__PURE__*/React.createElement("svg", _extends({
    role: "img",
    "aria-label": title ?? name,
    "aria-hidden": title === "" ? true : undefined,
    viewBox: g.viewBox,
    width: w,
    height: h,
    fill: "currentColor"
  }, rest, {
    style: {
      display: "block",
      flex: "none",
      color,
      transform: [flip ? "scaleY(-1)" : "", rotate ? `rotate(${rotate}deg)` : ""].filter(Boolean).join(" ") || undefined,
      ...style
    },
    dangerouslySetInnerHTML: {
      __html: g.body
    }
  }));
}
Icon.names = Object.keys(GLYPHS);
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/icon/Icon.jsx", error: String((e && e.message) || e) }); }

// components/catalog/CategoryRail.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: the white 159px-wide rail running down the left edge of the menu screen,
   chevron affordances top and bottom. */
function CategoryRail({
  children,
  onScrollUp,
  onScrollDown,
  height = 834,
  iconBase,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      width: 159,
      height,
      borderRadius: "var(--radius-card)",
      background: "var(--white)",
      boxShadow: "var(--shadow-raised)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "36px 0",
      boxSizing: "border-box",
      ...style
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onScrollUp,
    "aria-label": "Previous categories",
    style: {
      border: "none",
      background: "none",
      cursor: "pointer",
      padding: 8
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-up",
    width: 24,
    height: 12,
    color: "var(--ink-40)",
    title: "Previous"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 32
    }
  }, children), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onScrollDown,
    "aria-label": "More categories",
    style: {
      border: "none",
      background: "none",
      cursor: "pointer",
      padding: 8
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-up",
    flip: true,
    width: 24,
    height: 12,
    color: "var(--ink-40)",
    title: "More"
  })));
}
Object.assign(__ds_scope, { CategoryRail });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/catalog/CategoryRail.jsx", error: String((e && e.message) || e) }); }

// components/catalog/CategoryTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: the 159x140 category cell in the left rail. Selected = beige plate
   with a 2px black outline and the cup glyph; unselected = label only. */
function CategoryTile({
  label = "Cappuccino",
  selected = false,
  accent = "var(--beige)",
  onClick,
  iconBase,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    "aria-pressed": selected
  }, rest, {
    style: {
      width: 159,
      height: selected ? 140 : 105,
      border: "none",
      cursor: "pointer",
      padding: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      borderRadius: selected ? "var(--radius-nav)" : 0,
      background: selected ? accent : "transparent",
      boxShadow: selected ? "var(--border-frame)" : "none",
      transition: "background var(--dur) var(--ease)",
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--size-ui)",
      lineHeight: "var(--lh-tight)",
      color: selected ? "var(--text-nav)" : "var(--text-nav-inactive)",
      ...style
    }
  }), selected && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "cup-category",
    width: 61,
    height: 50,
    color: "var(--coffee)",
    title: label
  }), /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { CategoryTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/catalog/CategoryTile.jsx", error: String((e && e.message) || e) }); }

// components/commerce/AddButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: the 46x46 terracotta plus badge that floats over the cut-out product photos. */
function AddButton({
  onClick,
  size = 46,
  iconBase,
  label = "Add to order",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    "aria-label": label
  }, rest, {
    style: {
      width: size,
      height: size,
      padding: 0,
      border: "none",
      background: "none",
      cursor: "pointer",
      display: "grid",
      placeItems: "center",
      flex: "none",
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "plus-badge",
    size: size,
    color: "var(--accent)",
    title: label
  }));
}
Object.assign(__ds_scope, { AddButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/AddButton.jsx", error: String((e && e.message) || e) }); }

// components/catalog/CutoutProductTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma (Home page): the shipped menu treatment — a background-free product
   cut-out on the page surface, with the add badge overlapping its base. */
function CutoutProductTile({
  image,
  name = "Cinnamon and Cocoa",
  price = "\u20B999",
  onClick,
  onAdd,
  iconBase,
  width = 438,
  height = 410,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick
  }, rest, {
    style: {
      width,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      cursor: onClick ? "pointer" : "default",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width,
      height,
      background: image ? `url("${image}") 50% 90.777% / 100% 149.871% no-repeat` : "none"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.AddButton, {
    onClick: onAdd,
    iconBase: iconBase,
    style: {
      position: "absolute",
      left: "50%",
      bottom: -23,
      transform: "translateX(-50%)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 34,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "var(--num-price)",
      lineHeight: "var(--lh-num)",
      color: "var(--ink)"
    }
  }, price), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--title-card)",
      lineHeight: "var(--lh-tight)",
      color: "var(--text-primary)",
      textAlign: "center"
    }
  }, name));
}
Object.assign(__ds_scope, { CutoutProductTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/catalog/CutoutProductTile.jsx", error: String((e && e.message) || e) }); }

// components/commerce/PriceTag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: "Price tag" (12:435) — 133x47, radius 12, #DADADA plate + terracotta add square. */
function PriceTag({
  price = "\u20B999",
  onAdd,
  iconBase,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      position: "relative",
      width: 133,
      height: 47,
      flex: "none",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      borderRadius: "var(--radius-chip)",
      background: "var(--surface-field)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 26,
      top: 14,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "var(--num-price-sm)",
      lineHeight: "var(--lh-num)",
      color: "var(--ink)",
      whiteSpace: "nowrap"
    }
  }, price), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onAdd,
    "aria-label": "Add to order",
    style: {
      position: "absolute",
      left: 86,
      top: 0,
      width: 47,
      height: 47,
      padding: 0,
      border: "none",
      cursor: "pointer",
      borderRadius: "var(--radius-chip)",
      background: "var(--accent-soft)",
      display: "grid",
      placeItems: "center",
      transition: "background var(--dur) var(--ease)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "plus-small",
    width: 15.605,
    height: 15.605,
    color: "var(--ink-plum)",
    title: "Add"
  })));
}
Object.assign(__ds_scope, { PriceTag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/PriceTag.jsx", error: String((e && e.message) || e) }); }

// components/catalog/ProductCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma (Surface Pro 8 - 1): white card, radius 30, --shadow-raised.
   Selected cards carry an inset 5px --tan outline. */
function ProductCard({
  image,
  name = "Cinnamon and Cocoa",
  price = "\u20B999",
  selected = false,
  onClick,
  onAdd,
  iconBase,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick
  }, rest, {
    style: {
      width: 350,
      boxSizing: "border-box",
      padding: 20,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 20,
      borderRadius: "var(--radius-card)",
      background: "var(--surface-card)",
      boxShadow: selected ? "inset 0 0 0 5px var(--tan), var(--shadow-raised)" : "var(--shadow-raised)",
      cursor: onClick ? "pointer" : "default",
      transition: "box-shadow var(--dur) var(--ease)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 310,
      height: 310,
      borderRadius: "var(--radius-nav)",
      background: image ? `url("${image}") center / cover no-repeat` : "var(--surface-5)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--title-card)",
      lineHeight: "var(--lh-tight)",
      color: "var(--text-primary)",
      textWrap: "pretty"
    }
  }, name), /*#__PURE__*/React.createElement(__ds_scope.PriceTag, {
    price: price,
    onAdd: onAdd,
    iconBase: iconBase
  }));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/catalog/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/commerce/QuantityStepper.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: the white pill beside the price on the selected-coffee screen. */
function QuantityStepper({
  value = 1,
  onChange,
  min = 1,
  iconBase,
  style = {},
  ...rest
}) {
  const btn = {
    border: "none",
    background: "none",
    padding: 0,
    cursor: "pointer",
    display: "grid",
    placeItems: "center",
    width: 24,
    height: 24
  };
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      width: 152,
      height: 54,
      borderRadius: "var(--radius-pill)",
      background: "var(--white)",
      boxShadow: "var(--shadow-raised)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: btn,
    "aria-label": "Decrease",
    onClick: () => onChange && onChange(Math.max(min, value - 1))
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      width: 16,
      height: 2,
      background: "var(--beige)"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 18,
      textAlign: "center",
      fontFamily: "var(--font-body)",
      fontWeight: 400,
      fontSize: "var(--num-price)",
      lineHeight: "var(--lh-body)",
      color: "var(--ink)"
    }
  }, value), /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: btn,
    "aria-label": "Increase",
    onClick: () => onChange && onChange(value + 1)
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "plus-small",
    size: 16,
    color: "var(--beige)",
    title: "Increase"
  })));
}
Object.assign(__ds_scope, { QuantityStepper });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/commerce/QuantityStepper.jsx", error: String((e && e.message) || e) }); }

// components/controls/SearchField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: 750x83, radius 30, #DADADA. Rosarivo 25 placeholder, --ink-30 magnifier. */
function SearchField({
  value,
  onChange,
  placeholder = "Browse your favourite coffee here..",
  width = 750,
  iconBase,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 20,
      boxSizing: "border-box",
      width,
      height: 83,
      padding: "0 32px 0 38px",
      borderRadius: "var(--radius-card)",
      background: "var(--surface-field)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("input", {
    value: value,
    onChange: onChange && (e => onChange(e.target.value)),
    placeholder: placeholder,
    style: {
      flex: 1,
      minWidth: 0,
      border: "none",
      outline: "none",
      background: "transparent",
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--size-search)",
      lineHeight: "var(--lh-tight)",
      color: "var(--text-primary)"
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "search",
    width: 32,
    height: 33,
    color: "var(--icon-muted)",
    title: "Search"
  }));
}
Object.assign(__ds_scope, { SearchField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/SearchField.jsx", error: String((e && e.message) || e) }); }

// components/controls/SizeOption.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: 113x113, radius 30. Selected = beige plate, inset 2px black, filled cup glyph.
   Unselected = white plate, outline cup glyph in --beige. */
function SizeOption({
  label = "SHORT",
  selected = false,
  onClick,
  iconBase,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick,
    "aria-pressed": selected
  }, rest, {
    style: {
      width: 113,
      height: 113,
      border: "none",
      cursor: "pointer",
      padding: "0 0 12px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      borderRadius: "var(--radius-card)",
      flex: "none",
      background: selected ? "var(--surface-selected)" : "var(--white)",
      boxShadow: selected ? "var(--shadow-outlined)" : "var(--shadow-raised)",
      transition: "background var(--dur) var(--ease)",
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--size-cup)",
      lineHeight: "var(--lh-body)",
      color: "var(--ink)",
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: selected ? "cup-size-filled" : "cup-size-outline",
    width: selected ? 37 : 44,
    height: selected ? 41 : 49,
    color: selected ? "var(--ink)" : "var(--icon-cup)",
    title: label
  }), /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { SizeOption });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/controls/SizeOption.jsx", error: String((e && e.message) || e) }); }

// components/navigation/BackToMenu.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: long left arrow + Rosarivo 20 label, top-left of the detail screen. */
function BackToMenu({
  label = "BACK TO MENU",
  onClick,
  iconBase,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick
  }, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 20,
      border: "none",
      background: "none",
      cursor: "pointer",
      padding: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--size-ui)",
      lineHeight: "var(--lh-tight)",
      color: "var(--text-primary)",
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-left",
    width: 53,
    height: 33,
    color: "var(--ink)",
    title: label
  }), /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { BackToMenu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/BackToMenu.jsx", error: String((e && e.message) || e) }); }

// components/navigation/OrderStatusButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: 106px beige disc + service bell, the label overlapping its right edge,
   then the terracotta item count. Top-right of every kiosk screen. */
function OrderStatusButton({
  count = 2,
  label = "ORDER STATUS",
  accent = "var(--beige)",
  onClick,
  iconBase,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onClick: onClick
  }, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 31,
      border: "none",
      background: "none",
      cursor: "pointer",
      padding: 0,
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 106,
      height: 106,
      borderRadius: "var(--radius-round)",
      background: accent,
      display: "grid",
      placeItems: "center",
      marginRight: -29
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "service-bell",
    width: 48,
    height: 38,
    color: "var(--icon-primary)",
    title: label
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--size-ui)",
      lineHeight: "var(--lh-tight)",
      color: "var(--text-nav)",
      whiteSpace: "nowrap"
    }
  }, label)), /*#__PURE__*/React.createElement(__ds_scope.CountBadge, {
    count: count
  }));
}
Object.assign(__ds_scope, { OrderStatusButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/OrderStatusButton.jsx", error: String((e && e.message) || e) }); }

// components/order/CartLineItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: 80x80 photo thumb, Rosarivo 20 name, terracotta count. Hairline rule between rows. */
function CartLineItem({
  image,
  name = "Cinnamon and Cocoa",
  count = 2,
  divider = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 28,
      padding: "14px 0",
      borderTop: divider ? "1px solid var(--stroke-hair)" : "none",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 80,
      height: 80,
      flex: "none",
      background: image ? `url("${image}") center / cover no-repeat` : "var(--surface-5)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--size-ui)",
      lineHeight: "var(--lh-body)",
      color: "var(--ink)"
    }
  }, name), /*#__PURE__*/React.createElement(__ds_scope.CountBadge, {
    count: count
  }));
}
Object.assign(__ds_scope, { CartLineItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/order/CartLineItem.jsx", error: String((e && e.message) || e) }); }

// components/order/SlideToClose.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: 64px terracotta handle, two dot triplets, Roboto 15 label at --accent-ghost,
   and a dotted-circle check as the slide target. */
function SlideToClose({
  label = "SLIDE TO CLOSE TABLE",
  onClick,
  iconBase,
  style = {},
  ...rest
}) {
  const dots = /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      gap: 7
    }
  }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 6,
      height: 6,
      borderRadius: "var(--radius-round)",
      background: "var(--accent-ghost)"
    }
  })));
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick
  }, rest, {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 18,
      cursor: onClick ? "pointer" : "default",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 64,
      flex: "none",
      borderRadius: "var(--radius-round)",
      background: "var(--accent-soft)",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-right",
    width: 11,
    height: 22,
    color: "var(--white)",
    title: label
  })), dots, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-meta)",
      fontWeight: 400,
      fontSize: "var(--meta)",
      lineHeight: "var(--lh-tight)",
      color: "var(--accent-ghost)",
      whiteSpace: "nowrap"
    }
  }, label), dots, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: 59,
      height: 59,
      flex: "none",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "dotted-circle",
    size: 59,
    color: "var(--accent-ghost)",
    title: "",
    style: {
      position: "absolute"
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    width: 16,
    height: 12,
    color: "var(--accent-ghost)",
    title: "Close table"
  })));
}
Object.assign(__ds_scope, { SlideToClose });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/order/SlideToClose.jsx", error: String((e && e.message) || e) }); }

// components/order/StatusStep.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: 6px dot on a vertical --ink-20 rule, Rosarivo 20 title, Roboto 15 timestamp.
   Steps not yet reached drop to 50% ink. */
function StatusStep({
  title = "Ordered",
  time,
  done = true,
  last = false,
  children,
  style = {},
  ...rest
}) {
  const ink = done ? "var(--ink)" : "var(--ink-50)";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      gap: 24,
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      paddingTop: 10,
      flex: "none",
      width: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "var(--radius-round)",
      background: ink,
      flex: "none"
    }
  }), !last && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 1.5,
      flex: 1,
      minHeight: 28,
      background: "var(--stroke-rule)"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      paddingBottom: last ? 0 : 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--display-panel)",
      lineHeight: "var(--lh-tight)",
      color: ink
    }
  }, title), time && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-meta)",
      fontWeight: 400,
      fontSize: "var(--meta)",
      lineHeight: "var(--lh-body)",
      color: "var(--text-secondary)",
      whiteSpace: "nowrap"
    }
  }, time)), children && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, children)));
}
Object.assign(__ds_scope, { StatusStep });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/order/StatusStep.jsx", error: String((e && e.message) || e) }); }

// components/order/SummaryRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Figma: Subtotal / Discount -10% / Total rows with hairline rules; Total steps up in size. */
function SummaryRow({
  label = "Subtotal",
  value = "\u20B9456.90",
  emphasis = false,
  divider = true,
  style = {},
  ...rest
}) {
  const size = emphasis ? "var(--title-card)" : "var(--size-ui)";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: 20,
      padding: "12px 0",
      borderTop: divider ? "1px solid var(--stroke-hair)" : "none",
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: size,
      lineHeight: "var(--lh-body)",
      color: "var(--ink)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", null, label), /*#__PURE__*/React.createElement("span", null, value));
}
Object.assign(__ds_scope, { SummaryRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/order/SummaryRow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/kiosk/DetailScreen.jsx
try { (() => {
/* Product detail — recreation of the "Selected Coffee" frame (27:142). */
const NS_D = window.CoffeeHouseKioskDesignSystem_427d86;
function DetailScreen({
  drink,
  cart,
  onBack,
  onOpenStatus,
  onPlace
}) {
  const {
    BackToMenu,
    OrderStatusButton,
    FieldLabel,
    SizeOption,
    OptionChip,
    QuantityStepper,
    PlaceOrderButton
  } = NS_D;
  const [size, setSize] = React.useState("SHORT");
  const [extra, setExtra] = React.useState("SUGAR");
  const [milk, setMilk] = React.useState("ALMOND MILK");
  const [qty, setQty] = React.useState(1);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 1440,
      height: 960,
      overflow: "hidden",
      borderRadius: "var(--radius-frame)",
      background: "var(--surface-2)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: -379,
      top: 48,
      width: 948,
      height: 982,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 200,
      top: 198,
      width: 609,
      height: 609,
      borderRadius: "var(--radius-round)",
      background: "var(--surface-5)"
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/products/hero-cinnamon-cocoa.png",
    alt: drink.name,
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      width: 948,
      height: 982,
      objectFit: "cover"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 73,
      top: 86
    }
  }, /*#__PURE__*/React.createElement(BackToMenu, {
    iconBase: "../../assets/icons",
    onClick: onBack
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 1048,
      top: 50
    }
  }, /*#__PURE__*/React.createElement(OrderStatusButton, {
    count: cart,
    iconBase: "../../assets/icons",
    onClick: onOpenStatus
  })), /*#__PURE__*/React.createElement("h1", {
    style: {
      position: "absolute",
      left: 561,
      top: 166,
      margin: 0,
      width: 800,
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--display-hero)",
      lineHeight: "var(--lh-body)",
      color: "var(--text-primary)"
    }
  }, drink.name), /*#__PURE__*/React.createElement("p", {
    style: {
      position: "absolute",
      left: 568,
      top: 300,
      margin: 0,
      width: 714,
      fontFamily: "var(--font-body)",
      fontWeight: 400,
      fontSize: "var(--body-desc)",
      lineHeight: "var(--lh-body)",
      color: "var(--ink)",
      textWrap: "pretty"
    }
  }, DESCRIPTION), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 568,
      top: 358
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "SIZE"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 19,
      marginTop: 12
    }
  }, SIZES.map(s => /*#__PURE__*/React.createElement(SizeOption, {
    key: s,
    label: s,
    selected: s === size,
    iconBase: "../../assets/icons",
    onClick: () => setSize(s)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 568,
      top: 524
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "EXTRA"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 30,
      marginTop: 12
    }
  }, EXTRAS.map(e => /*#__PURE__*/React.createElement(OptionChip, {
    key: e,
    label: e,
    selected: e === extra,
    onClick: () => setExtra(e)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 568,
      top: 618
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "MILK TYPE"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 24,
      marginTop: 12
    }
  }, MILKS.map(m => /*#__PURE__*/React.createElement(OptionChip, {
    key: m,
    label: m,
    selected: m === milk,
    onClick: () => setMilk(m)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 568,
      top: 682,
      display: "flex",
      alignItems: "center",
      gap: 36
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "var(--num-jumbo)",
      lineHeight: "var(--lh-num)",
      color: "var(--ink)"
    }
  }, drink.price), /*#__PURE__*/React.createElement(QuantityStepper, {
    value: qty,
    onChange: setQty,
    iconBase: "../../assets/icons"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 568,
      top: 762
    }
  }, /*#__PURE__*/React.createElement(PlaceOrderButton, {
    onClick: () => onPlace(qty)
  })));
}
Object.assign(window, {
  DetailScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/kiosk/DetailScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/kiosk/MenuScreen.jsx
try { (() => {
/* Kiosk menu — recreation of the "Home page" frame (27:100). */
const NS_M = window.CoffeeHouseKioskDesignSystem_427d86;
function MenuScreen({
  variant,
  cart,
  onOpenStatus,
  onPick,
  onAdd
}) {
  const {
    CategoryRail,
    CategoryTile,
    SearchField,
    OrderStatusButton,
    CutoutProductTile,
    ProductCard
  } = NS_M;
  const [category, setCategory] = React.useState("Cappuccino");
  const [query, setQuery] = React.useState("");
  const grid = variant === "cards";
  const accent = grid ? "var(--tan)" : "var(--beige)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 1440,
      height: 960,
      overflow: "hidden",
      borderRadius: "var(--radius-frame)",
      background: "var(--surface-1)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 100,
      top: 63
    }
  }, /*#__PURE__*/React.createElement(CategoryRail, {
    height: 834,
    iconBase: "../../assets/icons"
  }, CATEGORIES.map(c => /*#__PURE__*/React.createElement(CategoryTile, {
    key: c,
    label: c,
    selected: c === category,
    accent: accent,
    iconBase: "../../assets/icons",
    onClick: () => setCategory(c)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 272,
      top: 59
    }
  }, /*#__PURE__*/React.createElement(SearchField, {
    value: query,
    onChange: setQuery,
    iconBase: "../../assets/icons"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 1068,
      top: 50
    }
  }, /*#__PURE__*/React.createElement(OrderStatusButton, {
    count: cart,
    accent: accent,
    iconBase: "../../assets/icons",
    onClick: onOpenStatus
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 272,
      top: 199,
      width: 1168,
      height: 730,
      overflow: "hidden",
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      columnGap: grid ? 30 : 0,
      rowGap: grid ? 36 : 60,
      justifyItems: "center"
    }
  }, DRINKS.map(d => grid ? /*#__PURE__*/React.createElement(ProductCard, {
    key: d.id,
    image: d.photo,
    name: d.name,
    price: d.price,
    selected: d.id === "cinnamon",
    iconBase: "../../assets/icons",
    onClick: () => onPick(d),
    onAdd: () => onAdd(d)
  }) : /*#__PURE__*/React.createElement(CutoutProductTile, {
    key: d.id,
    image: d.cutout,
    name: d.name,
    price: d.price,
    width: 389,
    height: 364,
    onClick: () => onPick(d),
    onAdd: () => onAdd(d)
  }))));
}
Object.assign(window, {
  MenuScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/kiosk/MenuScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/kiosk/OrderPanel.jsx
try { (() => {
/* Order status drawer — recreation of the "Order Status" frame (27:189). */
const NS_O = window.CoffeeHouseKioskDesignSystem_427d86;
function OrderPanel({
  items,
  onHide
}) {
  const {
    StatusStep,
    CartLineItem,
    SummaryRow,
    SlideToClose,
    Icon
  } = NS_O;
  const ordered = items.slice(0, 1);
  const preparing = items.slice(1);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 961,
      top: 0,
      width: 479,
      height: 960,
      background: "var(--surface-2)",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minHeight: 0,
      padding: "75px 40px 0",
      boxSizing: "border-box",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 400,
      fontSize: "var(--display-panel)",
      lineHeight: "var(--lh-tight)",
      color: "var(--text-primary)"
    }
  }, "Order Status"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onHide,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 16,
      border: "none",
      background: "none",
      cursor: "pointer",
      padding: 0,
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-ui)",
      lineHeight: "var(--lh-tight)",
      color: "var(--ink)"
    }
  }, "HIDE", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-left",
    rotate: 180,
    width: 53,
    height: 33,
    color: "var(--ink)",
    title: "Hide"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(StatusStep, {
    title: "Ordered",
    time: "JUST NOW"
  }, ordered.map((d, i) => /*#__PURE__*/React.createElement(CartLineItem, {
    key: d.id,
    image: d.thumb,
    name: d.name,
    count: d.count,
    divider: i > 0
  }))), /*#__PURE__*/React.createElement(StatusStep, {
    title: "Preparing",
    time: "12 MINS AGO"
  }, preparing.map((d, i) => /*#__PURE__*/React.createElement(CartLineItem, {
    key: d.id,
    image: d.thumb,
    name: d.name,
    count: d.count,
    divider: i > 0
  }))), /*#__PURE__*/React.createElement(StatusStep, {
    title: "Finishing ",
    done: false
  }), /*#__PURE__*/React.createElement(StatusStep, {
    title: "Served",
    done: false,
    last: true
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "none",
      height: 277,
      background: "var(--surface-panel-foot)",
      padding: "24px 40px",
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SummaryRow, {
    label: "Subtotal",
    value: "\\u20B9456.90",
    divider: false
  }), /*#__PURE__*/React.createElement(SummaryRow, {
    label: "Discount -10%",
    value: "\\u20B945.69"
  }), /*#__PURE__*/React.createElement(SummaryRow, {
    label: "Total",
    value: "\\u20B9411.21",
    emphasis: true
  })), /*#__PURE__*/React.createElement(SlideToClose, {
    iconBase: "../../assets/icons",
    onClick: onHide
  })));
}
Object.assign(window, {
  OrderPanel
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/kiosk/OrderPanel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/kiosk/data.js
try { (() => {
const CATEGORIES = ["Cappuccino", "Latte", "Americano", "Expresso", "Flat White"];
const DRINKS = [{
  id: "cinnamon",
  name: "Cinnamon and Cocoa",
  price: "\u20B999",
  cutout: "../../assets/products/cutout-cinnamon-cocoa.png",
  photo: "../../assets/products/photo-1.png",
  thumb: "../../assets/products/cutout-cinnamon-cocoa.png"
}, {
  id: "caramel",
  name: "Drizzled with Caramel",
  price: "\u20B9199",
  cutout: "../../assets/products/cutout-drizzled-caramel.png",
  photo: "../../assets/products/photo-2.png",
  thumb: "../../assets/products/thumb-drizzled-caramel.png"
}, {
  id: "dalgona",
  name: "Dalgona  Macha",
  price: "\u20B9150",
  cutout: "../../assets/products/cutout-dalgona-macha.png",
  photo: "../../assets/products/photo-3.png",
  thumb: "../../assets/products/thumb-dalgona-macha.png"
}, {
  id: "blueberry",
  name: "Bursting Blueberry",
  price: "\u20B9120",
  cutout: "../../assets/products/cutout-bursting-blueberry.png",
  photo: "../../assets/products/photo-4.png",
  thumb: "../../assets/products/cutout-bursting-blueberry.png"
}, {
  id: "whipped",
  name: "Whipped chocolate",
  price: "\u20B999",
  cutout: "../../assets/products/cutout-whipped-chocolate.png",
  photo: "../../assets/products/photo-5.png",
  thumb: "../../assets/products/cutout-whipped-chocolate.png"
}, {
  id: "coco",
  name: "Coco & Vanilla Cream  ",
  price: "\u20B9199",
  cutout: "../../assets/products/cutout-coco-vanilla.png",
  photo: "../../assets/products/photo-6.png",
  thumb: "../../assets/products/cutout-coco-vanilla.png"
}];
const DESCRIPTION = "A single espresso shot poured into hot foamy milk, with the surface topped with mildly sweetened cocoa powder and drizzled with scrumptious caramel syrup.";
const SIZES = ["SHORT", "TALL", "GRANDE", "VENTI"];
const EXTRAS = ["SUGAR", "MILK"];
const MILKS = ["OAT MILK", "SOY MILK", "ALMOND MILK"];
Object.assign(window, {
  CATEGORIES,
  DRINKS,
  DESCRIPTION,
  SIZES,
  EXTRAS,
  MILKS
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/kiosk/data.js", error: String((e && e.message) || e) }); }

__ds_ns.CategoryRail = __ds_scope.CategoryRail;

__ds_ns.CategoryTile = __ds_scope.CategoryTile;

__ds_ns.CutoutProductTile = __ds_scope.CutoutProductTile;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.AddButton = __ds_scope.AddButton;

__ds_ns.CountBadge = __ds_scope.CountBadge;

__ds_ns.PriceTag = __ds_scope.PriceTag;

__ds_ns.QuantityStepper = __ds_scope.QuantityStepper;

__ds_ns.FieldLabel = __ds_scope.FieldLabel;

__ds_ns.OptionChip = __ds_scope.OptionChip;

__ds_ns.PlaceOrderButton = __ds_scope.PlaceOrderButton;

__ds_ns.SearchField = __ds_scope.SearchField;

__ds_ns.SizeOption = __ds_scope.SizeOption;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.BackToMenu = __ds_scope.BackToMenu;

__ds_ns.OrderStatusButton = __ds_scope.OrderStatusButton;

__ds_ns.CartLineItem = __ds_scope.CartLineItem;

__ds_ns.SlideToClose = __ds_scope.SlideToClose;

__ds_ns.StatusStep = __ds_scope.StatusStep;

__ds_ns.SummaryRow = __ds_scope.SummaryRow;

})();
