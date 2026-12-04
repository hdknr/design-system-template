/* 描画キットの描き方（design-system の build-outputs.py が component-specs.csv から作る。手で直さない）。外を読まない・大域の名前は DesignSystemKit だけ */
(function (root) {
  "use strict";
  var DATA = {"components": [{"id": "CMP-001", "name": "Button"}, {"id": "CMP-002", "name": "TextField"}], "specs": [{"component": "CMP-001", "variation": "primary", "state": "通常", "styles": [["color", "var(--color-button-fg)"], ["background-color", "var(--color-button-bg)"]], "undecided": []}, {"component": "CMP-001", "variation": "primary", "state": "フォーカス", "styles": [["color", "var(--color-button-fg)"], ["background-color", "var(--color-button-bg)"]], "undecided": []}, {"component": "CMP-001", "variation": "primary", "state": "無効", "styles": [["color", "var(--color-button-fg)"], ["background-color", "var(--color-button-bg)"]], "undecided": []}, {"component": "CMP-002", "variation": "標準", "state": "通常", "styles": [["color", "var(--color-field-fg)"], ["background-color", "var(--color-field-bg)"], ["border", "var(--border-field)"]], "undecided": []}, {"component": "CMP-002", "variation": "標準", "state": "フォーカス", "styles": [["color", "var(--color-field-fg)"], ["background-color", "var(--color-field-bg)"], ["border", "var(--border-field)"]], "undecided": []}, {"component": "CMP-002", "variation": "標準", "state": "エラー", "styles": [["color", "var(--color-field-fg)"], ["background-color", "var(--color-field-bg)"], ["border", "var(--border-field)"]], "undecided": []}, {"component": "CMP-002", "variation": "標準", "state": "無効", "styles": [["color", "var(--color-field-fg)"], ["background-color", "var(--color-field-bg)"], ["border", "var(--border-field)"]], "undecided": []}]};
  function find(name) {
    for (var i = 0; i < DATA.components.length; i++) {
      var c = DATA.components[i];
      if (c.id === name || (c.name !== null && c.name === name)) { return c; }
    }
    return null;
  }
  function failure(doc, message) {
    var el = doc.createElement("div");
    el.className = "ds-part ds-error";
    el.setAttribute("data-ds-error", message);
    el.textContent = message;
    return el;
  }
  function draw(doc, part, options) {
    var variation = options.variation, state = options.state || "通常", spec = null, i;
    for (i = 0; i < DATA.specs.length; i++) {
      var s = DATA.specs[i];
      if (s.component !== part.id) { continue; }
      if (variation === undefined || variation === null) { variation = s.variation; }
      if (s.variation === variation && s.state === state) { spec = s; break; }
    }
    if (spec === null) {
      return failure(doc, "表に無い部品の仕様: " + part.id + " " + variation + " " + state);
    }
    var el = doc.createElement("div");
    el.className = "ds-part";
    el.setAttribute("data-ds-component", part.name !== null ? part.name : part.id);
    el.setAttribute("data-ds-variation", spec.variation);
    el.setAttribute("data-ds-state", spec.state);
    if (spec.undecided.length) { el.setAttribute("data-ds-undecided", spec.undecided.join("、")); }
    for (i = 0; i < spec.styles.length; i++) { el.style.setProperty(spec.styles[i][0], spec.styles[i][1]); }
    el.textContent = options.label !== undefined && options.label !== null ? String(options.label) : (part.name !== null ? part.name : part.id);
    return el;
  }
  function render(target, name, options) {
    var doc = target.ownerDocument;
    var part = find(name);
    var el = part === null ? failure(doc, "表に無い部品: " + name) : draw(doc, part, options || {});
    target.appendChild(el);
    return el;
  }
  function components() {
    var out = [];
    for (var i = 0; i < DATA.components.length; i++) { out.push(DATA.components[i].name !== null ? DATA.components[i].name : DATA.components[i].id); }
    return out;
  }
  root.DesignSystemKit = { render: render, components: components };
})(typeof globalThis !== "undefined" ? globalThis : this);
