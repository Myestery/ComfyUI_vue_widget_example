(function(){"use strict";try{if(typeof document<"u"){var t=document.createElement("style");t.appendChild(document.createTextNode("*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }.absolute{position:absolute}.relative{position:relative}.ml-1{margin-left:.25rem}.flex{display:flex}.min-w-\\[60px\\]{min-width:60px}.flex-1{flex:1 1 0%}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.items-center{align-items:center}.gap-0\\.5{gap:.125rem}.gap-1{gap:.25rem}.gap-2{gap:.5rem}.overflow-hidden{overflow:hidden}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rounded{border-radius:.25rem}.border-none{border-style:none}.bg-transparent{background-color:transparent}.p-0{padding:0}.py-1{padding-top:.25rem;padding-bottom:.25rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-medium{font-weight:500}.text-gray-400{--tw-text-opacity: 1;color:rgb(156 163 175 / var(--tw-text-opacity, 1))}.text-gray-500{--tw-text-opacity: 1;color:rgb(107 114 128 / var(--tw-text-opacity, 1))}.text-yellow-400{--tw-text-opacity: 1;color:rgb(250 204 21 / var(--tw-text-opacity, 1))}.opacity-50{opacity:.5}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-100{transition-duration:.1s}.hover\\:scale-110:hover{--tw-scale-x: 1.1;--tw-scale-y: 1.1;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}")),document.head.appendChild(t)}}catch(r){console.error("vite-plugin-css-injected-by-js",r)}})();
import { app as m } from "../../scripts/app.js";
const V = { class: "flex items-center gap-1 py-1" }, g = {
  key: 0,
  class: "text-xs text-gray-400 min-w-[60px] truncate"
}, p = { class: "flex gap-0.5" }, f = ["disabled", "aria-label", "onClick"], w = { class: "text-xs text-gray-400 ml-1" }, x = {
  __name: "WidgetStarRating",
  props: /* @__PURE__ */ Vue.mergeModels({
    widget: {
      type: Object,
      required: !0
    }
  }, {
    modelValue: { default: 0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const u = window.Vue.computed, i = e, n = Vue.useModel(e, "modelValue"), a = u(() => {
      var t;
      return ((t = i.widget.options) == null ? void 0 : t.maxStars) ?? 5;
    });
    function r(t) {
      var l;
      (l = i.widget.options) != null && l.disabled || (n.value = n.value === t ? 0 : t);
    }
    return (t, l) => (Vue.openBlock(), Vue.createElementBlock("div", V, [
      e.widget.label || e.widget.name ? (Vue.openBlock(), Vue.createElementBlock("span", g, Vue.toDisplayString(e.widget.label ?? e.widget.name), 1)) : Vue.createCommentVNode("", !0),
      Vue.createElementVNode("div", p, [
        (Vue.openBlock(!0), Vue.createElementBlock(Vue.Fragment, null, Vue.renderList(Vue.unref(a), (o) => {
          var s;
          return Vue.openBlock(), Vue.createElementBlock("button", {
            key: o,
            type: "button",
            class: Vue.normalizeClass(["border-none bg-transparent p-0 text-lg transition-transform duration-100 hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50", o <= n.value ? "text-yellow-400" : "text-gray-500"]),
            disabled: (s = e.widget.options) == null ? void 0 : s.disabled,
            "aria-label": `Rate ${o} out of ${Vue.unref(a)}`,
            onClick: (d) => r(o)
          }, " ★ ", 10, f);
        }), 128))
      ]),
      Vue.createElementVNode("span", w, Vue.toDisplayString(n.value) + "/" + Vue.toDisplayString(Vue.unref(a)), 1)
    ]));
  }
}, b = { class: "flex items-center gap-2 py-1" }, y = {
  key: 0,
  class: "text-xs text-gray-400 truncate",
  style: { "min-width": "60px" }
}, h = {
  __name: "WidgetProgressBar",
  props: /* @__PURE__ */ Vue.mergeModels({
    widget: {
      type: Object,
      required: !0
    }
  }, {
    modelValue: { default: 0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const u = window.Vue.computed, i = e, n = Vue.useModel(e, "modelValue"), a = u(() => Math.round(n.value * 100));
    function r(t) {
      var d;
      if ((d = i.widget.options) != null && d.disabled) return;
      const l = t.currentTarget.getBoundingClientRect(), o = t.clientX - l.left, s = Math.max(0, Math.min(1, o / l.width));
      n.value = Math.round(s * 100) / 100;
    }
    return (t, l) => {
      var o;
      return Vue.openBlock(), Vue.createElementBlock("div", b, [
        e.widget.label || e.widget.name ? (Vue.openBlock(), Vue.createElementBlock("span", y, Vue.toDisplayString(e.widget.label ?? e.widget.name), 1)) : Vue.createCommentVNode("", !0),
        Vue.createElementVNode("div", {
          class: Vue.normalizeClass(["flex-1 rounded overflow-hidden cursor-pointer", { "opacity-50 cursor-not-allowed": (o = e.widget.options) == null ? void 0 : o.disabled }]),
          style: { height: "20px", background: "#374151", position: "relative" },
          onClick: r
        }, [
          Vue.createElementVNode("div", {
            class: "rounded",
            style: Vue.normalizeStyle({
              width: `${Vue.unref(a)}%`,
              height: "100%",
              background: "linear-gradient(to right, #3b82f6, #a855f7)",
              transition: "width 0.2s"
            })
          }, null, 4),
          Vue.createElementVNode("span", {
            class: "text-xs font-medium",
            style: Vue.normalizeStyle({
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              color: Vue.unref(a) > 50 ? "#fff" : "#d1d5db"
            })
          }, Vue.toDisplayString(Vue.unref(a)) + "% ", 5)
        ], 2)
      ]);
    };
  }
};
m.registerExtension({
  name: "TestVueWidgets",
  getCustomVueWidgets() {
    return {
      star_rating: {
        component: x,
        aliases: ["STAR_RATING"]
      },
      progress_bar: {
        component: h,
        aliases: ["PROGRESS_BAR"]
      }
    };
  }
});
