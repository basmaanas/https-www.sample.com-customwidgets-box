class CircleProgressBarWidget extends HTMLElement {

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._value = 0;
  }

  connectedCallback() {
    this.render();
  }

  set value(val) {
    this._value = Math.min(100, Math.max(0, val));
    this.render();
  }

  get value() {
    return this._value;
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .circle {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: conic-gradient(
            #0a6ed1 ${this._value * 3.6}deg,
            #eaeaea 0deg
          );
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: Arial;
          font-size: 20px;
          font-weight: bold;
        }
      </style>
      <div class="circle">${this._value}%</div>
    `;
  }
}

customElements.define("circle-progress-widget", CircleProgressBarWidget);
(function () {
  let template = document.createElement("template");

  template.innerHTML = `
    <circle-progress-widget></circle-progress-widget>
  `;

  class SACCircleWidget extends HTMLElement {

    connectedCallback() {
      this.appendChild(template.content.cloneNode(true));
      this._widget = this.querySelector("circle-progress-widget");
    }

    onCustomWidgetBeforeUpdate(changedProps) {}

    onCustomWidgetAfterUpdate(changedProps) {
      if ("value" in changedProps) {
        this._widget.value = changedProps["value"];
      }
    }
  }

  customElements.define("com-sap-circle-progress", SACCircleWidget);
})();
