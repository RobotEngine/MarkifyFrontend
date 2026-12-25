import {
  head,
  body,
  app,
  PageFrame,
  fixed,
  favicon,

  assetURL,

  userID,
  account,

  changeGlobalImports,
  mouseDown,
  appendCSS,
  setPage,
  setFrame,
  sleep,
  cleanString,
  uncleanString,
  hash,
  timeSince,
  formatFullDate,
  addS,
  getParam,
  modifyParams,
  getEpoch,
  checkForAuth,
  sendRequest,
  socket,
  connected,
  subscribe,
  getLocalStore,
  setLocalStore,
  getObject,
  copyObject,
  objectUpdate,
  objectEqual,
  getTheme,
  textBoxError,
  clipBoardRead
} from "@/crucial";

export class Frame {
  html = `
  <section class="section">
    <div class="sectionContent">
      <div class="header">
        <div class="headerTitle">Markify does what <span></span></div>
        <div class="headerDetail">True classroom innovation isn't substitution, but redefinition. Markify gives your class capabilities that go far beyond what's possible with a physical whiteboard.</div>
      </div>
    </div>
  </section>
  `;

  static scoped = true;
  css = {
    ".section": `position: relative; display: flex; flex-direction: column; width: 100%; align-items: center`,
    ".sectionContent": `position: relative; display: flex; flex-direction: column; width: 100%; max-width: var(--maxContentWidth); height: fit-content; overflow-x: clip; align-items: center`,
    ".header": `box-sizing: border-box; display: flex; flex-direction: column; width: 100%; padding: 32px; align-items: center`,
    ".headerTitle": `box-sizing: border-box; width: 100%; font-size: clamp(24px, 6cqi, 28px); font-weight: 500; letter-spacing: 0.06em; text-wrap: balance`,
    ".headerTitle > span": `font-family: var(--playfulFont); font-size: clamp(32px, 10cqi, 42px); color: var(--theme); letter-spacing: 0.02em; cursor: none`,
    ".headerDetail": `box-sizing: border-box; width: 100%; margin: 16px 0; font-size: 18px; line-height: 150%; text-wrap: balance`,
  };
  
  js(frame) {
    if (this.parent?.destroyed) return;

    this.section = frame.querySelector(".section");

    // Setup Variable Text (shared manager owned by Launch-2.0.js):
    this.parent.waveManager.add(this.section.querySelector(".headerTitle > span"), "Dry-Erase Never Could", {
      maxWeight: 800
    });
  }
}