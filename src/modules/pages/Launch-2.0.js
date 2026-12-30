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

import { Pipeline } from "@modules/editor/Pipeline";

import { Frame as TopbarFrame } from "../marketing/topbar/Topbar";

import "@fontsource-variable/playpen-sans";

import { VariableFontWeightWave } from "../marketing/effects/VariableFontWeightWave";

// Static import the first section since it's required to see the page:
import { Frame as ShowcaseSection } from "../marketing/launch/sections/Showcase";

import dotsblackBackdrop from "@assets/backgrounds/dotsblack.svg?no-inline";
import dotswhiteBackdrop from "@assets/backgrounds/dotswhite.svg?no-inline";

export class Page extends PageFrame {
  sections = [
    ShowcaseSection,
    import("../marketing/launch/sections/Features"),
    import("../marketing/launch/sections/Testimonials"),
    import("../marketing/launch/sections/Trust"),
    import("../marketing/launch/sections/CallToAction")
  ];

  html = `
  <div class="page">
    <div class="interface">
      <div class="interfaceSide"></div>
      <div class="interfaceCenter">
        <div class="topbarHolder"></div>
        <svg class="overlay">
          <defs>
            <mask id="launch-overlay-frame-mask">
              <rect width="100%" height="100%" fill="white" />
              <rect x="8" y="8" rx="12" fill="black" style="width: calc(100% - 16px); height: calc(100% - 16px)" />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="var(--pageColor)" mask="url(#launch-overlay-frame-mask)" />
        </svg>
      </div>
      <div class="interfaceSide"></div>
    </div>
    <div class="container"></div>
  </div>
  `;
  css = {
    ".page": `--maxContentWidth: 1200px; --scrollOffset: 66px; --playfulFont: "Playpen Sans Variable", sans-serif; position: relative; width: 100%; height: fit-content; min-height: 100vh; min-height: 100dvh`,
    ".interface": `position: fixed; display: flex; width: 100%; height: 100%; left: 0; top: 0; pointer-events: none; user-select: none; z-index: 2`,
    ".interfaceSide": `flex: 1; background: var(--pageColor); opacity: 0; transition: .2s`,
    ".interfaceCenter": `position: relative; width: 100%; max-width: var(--maxContentWidth)`,
    ".topbarHolder": `position: absolute; width: calc(100% - 16px); height: calc(100% - 16px); left: 8px; top: 8px; border-radius: 12px; z-index: 2`,
    ".overlay": `position: absolute; inset: 0; width: 100%; height: 100%; left: 0; top: 0; z-index: 1; opacity: 0; transition: .2s; pointer-events: none`,
    ".interface[showoverlay] .topbarHolder": `box-shadow: var(--darkShadow); overflow: hidden`,
    ".interface[showoverlay] .interfaceSide": `opacity: 1 !important`,
    ".interface[showoverlay] .overlay": `opacity: 1 !important`,
    ".interface:not([showoverlay]) .topbarTopSection, .interface:not([showoverlay]) .topbarTop": `border-radius: 12px !important`,

    ".container": `position: relative; width: 100%; height: fit-content; z-index: 1`,
    ".section": `position: relative; width: 100%`
  };

  onConnect() {
    if (this.destroyed || this.pipeline == null) return;
    this.pipeline.publish("connect");
  }
  updateTheme() {
    if (this.destroyed || this.pipeline == null) return;
    if (getTheme() != "dark") {
      this.container.style.setProperty("--dotsBackground", "url(" + dotsblackBackdrop + ")");
    } else {
      this.container.style.setProperty("--dotsBackground", "url(" + dotswhiteBackdrop + ")");
    }
    this.pipeline.publish("theme");
  }

  syncBounds(event) {
    if (this.destroyed || this.pipeline == null) return;
    if (this.topbar != null) {
      this.topbar.update();
    }
    this.pipeline.publish("resize", { event });
    this.pipeline.publish("bounds_change", { type: "scroll", event });
  }

  destroyed = false;
  loadedSections = [];
  waveManager = null;

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;

    for (let section of this.loadedSections) {
      if (section != null && typeof section.destroy === "function") {
        section.destroy();
      }
    }
    this.loadedSections = [];

    if (this.waveManager != null) {
      this.waveManager.destroy();
      this.waveManager = null;
    }
  }

  close() {
    this.destroy();
  }

  async js(page) {
    this.pipeline = new Pipeline;

    this.interface = page.querySelector(".interface");
    this.topbarHolder = this.interface.querySelector(".topbarHolder");

    this.container = page.querySelector(".container");

    this.waveManager = new VariableFontWeightWave("launchWaveText", this.pipeline);

    // Attach listeners BEFORE loading sections / awaiting TopbarFrame so restored scroll events aren't missed:
    this.addEventListener(window, "resize", (event) => { this.syncBounds(event); }, { passive: true });
    this.addEventListener(window, "scroll", (event) => {
      this.pipeline.publish("scroll", { event });
      this.pipeline.publish("bounds_change", { type: "scroll", event });
    }, { passive: true });
    this.addEventListener(window, "pageshow", (event) => {
      if (event.persisted || window.scrollY > 0) {
        this.syncBounds(event);
      }
    });
    if (document.readyState !== "complete") {
      this.addEventListener(window, "load", (event) => {
        if (window.scrollY > 0) {
          this.syncBounds(event);
        }
      }, { once: true });
    }
    this.addEventListener(window, "pointermove", (event) => {
      this.pipeline.publish("pointermove", { event });
      this.pipeline.publish("click_move", { type: "pointermove", event });
    }, { passive: true });
    this.addEventListener(window, "touchmove", (event) => {
      this.pipeline.publish("touchmove", { event });
    }, { passive: true });
    this.addEventListener(window, "pointerup", (event) => {
      this.pipeline.publish("pointerup", { event });
      this.pipeline.publish("click_end", { type: "pointerup", event });
    }, { passive: true });
    this.addEventListener(window, "touchend", (event) => {
      this.pipeline.publish("touchend", { event });
    }, { passive: true });
    this.addEventListener(document, "pointerout", (event) => {
      if (event.relatedTarget != null) return;
      this.pipeline.publish("pointerleave", { event });
      this.pipeline.publish("click_leave", { type: "pointerleave", event });
    });

    // Load sections:
    let pendingSections = this.sections.length;
    for (let i = 0; i < this.sections.length; i++) {
      let newSection = document.createElement("div");
      newSection.className = "section";
      this.container.appendChild(newSection);
      this.setFrame(this.sections[i], newSection).then((mod) => {
        if (mod == null) return;
        if (this.destroyed) {
          mod.destroy?.();
          return;
        }
        this.loadedSections.push(mod);
      }).finally(() => {
        if (--pendingSections === 0 && window.scrollY > 0) {
          this.syncBounds();
        }
      });
    }

    // Set topbar:
    this.topbar = await this.setFrame(TopbarFrame, this.topbarHolder);
  }
}