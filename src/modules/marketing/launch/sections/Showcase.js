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

import { VariableFontWeightWave } from "../../effects/VariableFontWeightWave";

import blurBackdrop from "@assets/backgrounds/cursorgradient.svg?no-inline";
import dotsblackBackdrop from "@assets/backgrounds/dotsblack.svg?no-inline";
import dotswhiteBackdrop from "@assets/backgrounds/dotswhite.svg?no-inline";

import classroomBackdrop from "@assets/marketing/launch/showcase/backgrounds/classroom.png?no-inline";
import laptopModel from "@assets/marketing/launch/showcase/laptop.svg?raw";
import deskModel from "@assets/marketing/launch/showcase/desk.svg?raw";

export class Frame {
  html = `
  <section class="section">
    <div class="sticky">
      <div class="overviewBackdrop"></div>
      <div class="overviewCenterBackground">
        <div class="gradientA"></div>
        <div class="gradientB"></div>
        <div class="background"></div>
      </div>
      <div class="overviewSurroundElements"></div>
      <div class="showcaseRig">
        <div class="showcaseBackdrop"></div>
        <div class="showcaseCloseUpHolder">
          <div class="showcaseLaptop">${laptopModel}</div>
          <div class="showcaseDesk">${deskModel}</div>
          <div class="showcaseContent"></div>
        </div>
      </div>
    </div>
    <div class="scroll">
      <div class="scrollSection overviewContent">
        <div class="centerContent">
          <svg viewBox="0 0 500 70" class="headerSloganTop">
            <path id="slogan-top-curve" d="M 0,58 Q 250,16 500,58" fill="transparent" />
            <text width="500">
              <textPath href="#slogan-top-curve" startOffset="50%" text-anchor="middle">
                Bring the whiteboard to
              </textPath>
            </text>
          </svg>
          <div class="headerSloganBottom"></div>
          <div class="detailText">Markify brings every student onto a shared, real-time whiteboard. Give your class the freedom to collaborate while keeping full control over your lesson.</div>
          <div class="actionButtonHolder">
            <button class="openDashboard largeButton" openpage="app/dashboard"><div>Open Markify</div></button>
            <button class="openJoin largeButton" openpage="app/join">Join Lesson<img src="../images/tooltips/link.svg"></button>
          </div>
          <div class="headerPrice">Markify is <b>FREE</b> for educators and students.</div>
        </div>
      </div>
      <div class="scrollSection"></div>
      <div class="scrollSection"></div>
    </div>
  </section>
  `;

  static scoped = true;
  css = {
    ".section": `position: relative; display: grid; width: 100%; height: fit-content; min-height: 100vh; min-height: 100dvh; overflow-x: clip`,
    ".sticky, .scroll": `grid-area: 1 / 1; pointer-events: none`,

    ".sticky": `position: sticky; width: 100%; height: 100vh; height: 100dvh; left: 0; top: 0; background: var(--hover); overflow: clip`,
    ".overviewBackdrop": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background: var(--pageColor); will-change: opacity; z-index: 1`,
    ".overviewBackdrop:after": `content: ""; position: absolute; width: 100%; height: 100%; left: 0; top: 0; background-image: url(${blurBackdrop}); background-position: center; background-size: cover; opacity: .3`,
    ".overviewCenterBackground": `position: absolute; max-width: var(--maxContentWidth); left: 0; top: 0; transform: translate3d(calc(var(--x, 0px) - 50%), calc(var(--y, 0px) - 50%), 0); will-change: transform; z-index: 2`,
    ".overviewCenterBackground > .gradientA": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background: radial-gradient(var(--pageColor) 40%, transparent 60%); will-change: opacity`,
    ".overviewCenterBackground > .gradientB": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background: radial-gradient(var(--hover) 40%, transparent 60%); opacity: 0; will-change: opacity`,
    ".overviewCenterBackground > .background": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background-image: var(--dotsBackground); background-size: 24px 24px; background-position: center; -webkit-mask-image: radial-gradient(black 20%, transparent 50%); mask-image: radial-gradient(black 30%, transparent 60%); opacity: 0.04; transform: translate3d(0, var(--dotBackgroundYOffset, 0px), 0); will-change: opacity, transform`,
    ".overviewSurroundElements": `position: absolute; width: var(--maxContentWidth); height: 100%; max-height: 800px; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 4; overflow: clip`,

    ".scroll": `position: relative; width: 100%; height: fit-content`,
    ".scrollSection": `position: relative; box-sizing: border-box; display: flex; flex-direction: column; width: 100%; height: fit-content; min-height: 100vh; min-height: 100dvh; padding-top: var(--scrollOffset); justify-content: center; align-items: center`,
    ".overviewContent": `will-change: opacity`,

    ".centerContent": `position: relative; box-sizing: border-box; display: flex; flex-direction: column; width: 100%; max-width: 700px; padding: 8px; align-items: center; pointer-events: all`,
    ".headerSloganTop": `width: 100%; height: auto; font-family: var(--font); font-size: 28px; fill: var(--textColor); font-weight: 500; letter-spacing: 0.06em`,
    ".headerSloganBottom": `font-family: var(--playfulFont); font-size: clamp(40px, 10cqi, 76px); color: var(--theme); letter-spacing: 0.04em; cursor: none`,
    ".detailText": `width: 100%; margin: 32px 0; font-size: 18px; line-height: 150%; text-wrap: balance`,
    ".actionButtonHolder": `box-sizing: border-box; display: flex; flex-wrap: wrap; width: 100%; max-width: 600px; padding: 16px; gap: 16px; margin-top: 40px; justify-content: space-evenly`,
    ".actionButtonHolder > button": `--borderRadius: 20px; box-shadow: 0 0 24px 0 rgba(var(--themeRGB), .3)`,
    ".openDashboard": `display: flex; flex-direction: row; bottom: 0px; align-items: center; --borderRadius: 14px; background: var(--theme); color: #fff`,
    ".openDashboard img[loginBtnBeforeImg]": `width: 24px; height: 24px; margin-right: 8px; object-fit: cover; border-radius: 16px; border: 4px solid var(--secondary); background: var(--theme)`,
    ".openDashboard img[defaultLoginBtnBeforeImg]": `width: 24px; height: 24px; margin-right: 8px; object-fit: cover; border-radius: 16px; border: 4px solid var(--secondary); background: var(--theme)`,
    ".openDashboard img[loginBtnAfterImg]": `width: 24px; height: 24px; margin-left: 8px; filter: brightness(0) invert(1);`,
    ".openDashboard div[accountuser]": `white-space: nowrap; flex: 1;`,
    ".openJoin": `background: var(--pageColor); color: var(--secondary)`,
    ".openJoin img": `width: 24px; height: 24px; margin-left: 8px`,
    ".headerPrice": `margin-top: 24px; font-size: 16px; line-height: 150%; text-wrap: balance`,
    ".headerPrice b": `color: var(--theme); font-weight: 700`,

    ".showcaseRig": `--ratio: 626 / 402; --maxWidth: 760px; position: absolute; width: calc(100% - (var(--scrollOffset) * 2)); max-width: min(var(--maxWidth), calc((100cqh - (var(--scrollOffset) * 2)) * var(--ratio))); max-height: 100%; left: 50%; top: 50%; transform: translate3d(-50%, -50%, 0); aspect-ratio: var(--ratio); z-index: 3`,
    ".showcaseBackdrop": `position: absolute; width: 500%; height: 246%; left: 50%; top: 50%; transform: translate3d(-50%, -50%, 0) scale(0.88); background-image: url(${classroomBackdrop}); background-position: center; background-size: contain; background-repeat: no-repeat; will-change: opacity, transform; opacity: 0; visibility: hidden; z-index: 1`,
    ".showcaseCloseUpHolder": `position: relative; width: 100%; height: 100%; container-type: inline-size; transform: scale(0.72); will-change: opacity, transform; opacity: 0; visibility: hidden; z-index: 2`,
    ".showcaseLaptop": `position: absolute; width: 128%; left: 50%; top: 50%; transform: translate3d(-50%, -50%, 0); z-index: 2`,
    ".showcaseLaptop > svg": `display: block; width: 100%; overflow: visible`,
    ".showcaseDesk": `position: absolute; width: 184%; left: 50%; top: 50%; transform: translate3d(-50%, -50%, 0); z-index: 1`,
    ".showcaseDesk > svg": `display: block; width: 100%; overflow: visible`,
    ".showcaseContent": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background: var(--pageColor); border-radius: 2.11cqw; pointer-events: all; z-index: 3; overflow: clip`,
  };

  DOT_BACKGROUND_TILE_SIZE = 24;

  overviewOpacity = 1;
  targetOverviewOpacity = 1;
  showcaseProgress = 0;
  targetShowcaseProgress = 0;
  scrollRAF = null;
  fadeStart = 0;

  applyOverviewOpacity() {
    let opacity = this.overviewOpacity;
    this.overviewBackdrop.style.opacity = opacity;
    this.overviewContent.style.opacity = opacity;
    this.gradientA.style.opacity = opacity;
    this.gradientB.style.opacity = 1 - opacity;
    this.dotsBackground.style.opacity = 0.04 * opacity;
    this.overviewContent.style.visibility = opacity <= 0.005 ? "hidden" : "visible";
  }

  applyShowcase() {
    let p = this.showcaseProgress;

    // 1. Classroom backdrop (slower zoom for depth):
    let backdropScale = 0.88 + (0.12 * p); // 0.88 -> 1
    this.showcaseBackdrop.style.opacity = p * p;
    this.showcaseBackdrop.style.transform = `translate3d(-50%, -50%, 0) scale(${backdropScale})`;
    this.showcaseBackdrop.style.visibility = p <= 0.005 ? "hidden" : "visible";

    // 2. Laptop + future desk + screen content (faster zoom for parallax):
    let closeUpScale = 0.72 + (0.28 * p); // 0.72 -> 1
    this.showcaseCloseUpHolder.style.opacity = p * p;
    this.showcaseCloseUpHolder.style.transform = `scale(${closeUpScale})`;
    this.showcaseCloseUpHolder.style.visibility = p <= 0.005 ? "hidden" : "visible";
  }

  scrollRefresh() {
    let needsNextFrame = false;

    // 1. Overview fade:
    let overviewDiff = this.targetOverviewOpacity - this.overviewOpacity;
    if (Math.abs(overviewDiff) > 0.001) {
      this.overviewOpacity += overviewDiff * 0.15;
      this.applyOverviewOpacity();
      needsNextFrame = true;
    } else if (this.overviewOpacity !== this.targetOverviewOpacity) {
      this.overviewOpacity = this.targetOverviewOpacity;
      this.applyOverviewOpacity();
    }

    // 2. Showcase backdrop + laptop zoom:
    let showcaseDiff = this.targetShowcaseProgress - this.showcaseProgress;
    if (Math.abs(showcaseDiff) > 0.001) {
      this.showcaseProgress += showcaseDiff * 0.15;
      this.applyShowcase();
      needsNextFrame = true;
    } else if (this.showcaseProgress !== this.targetShowcaseProgress) {
      this.showcaseProgress = this.targetShowcaseProgress;
      this.applyShowcase();
    }

    if (needsNextFrame == true) {
      this.scrollRAF = requestAnimationFrame(() => this.scrollRefresh());
    } else {
      this.scrollRAF = null;
    }
  }

  onBoundsChange(instant = false) {
    let scrollY = window.scrollY;

    // Keep position locked 1:1 with scroll (no lag):
    this.overviewCenterBackground.style.setProperty("--y", (this.centerY - scrollY) + "px");
    this.overviewCenterBackground.style.setProperty("--dotBackgroundYOffset", (scrollY % this.DOT_BACKGROUND_TILE_SIZE) + "px");

    // Shift fade/zoom progress so nothing starts until .centerContent clears the bottom edge:
    let fadeScroll = Math.max(scrollY - this.fadeStart, 0);

    // Overview fades out across the next half-viewport:
    this.targetOverviewOpacity = 1 - Math.min(fadeScroll / (this.fixedHeight / 2), 1);

    // Showcase zooms alongside it and finishes at 0.75 * fixedHeight after fadeStart:
    let showcaseEnd = this.fixedHeight * 0.75;
    this.targetShowcaseProgress = Math.min(fadeScroll / showcaseEnd, 1);

    if (instant == true) {
      this.overviewOpacity = this.targetOverviewOpacity;
      this.applyOverviewOpacity();
      this.showcaseProgress = this.targetShowcaseProgress;
      this.applyShowcase();
    } else if (this.scrollRAF == null) {
      this.scrollRAF = requestAnimationFrame(() => this.scrollRefresh());
    }
  }

  onResize() {
    this.fixedHeight = fixed.offsetHeight;

    let rect = this.overviewCenterContent.getBoundingClientRect();
    this.centerX = rect.left + (rect.width / 2) + window.scrollX;
    this.centerY = rect.top + (rect.height / 2) + window.scrollY;

    // 0 if .centerContent fits inside the viewport; overflow pixels if it's taller:
    this.fadeStart = Math.max(0, rect.bottom + window.scrollY - this.fixedHeight);

    this.overviewCenterBackground.style.width = (rect.width * 2) + "px";
    this.overviewCenterBackground.style.height = (rect.height * 2) + "px";
    this.overviewCenterBackground.style.setProperty("--x", this.centerX + "px");
  }

  updateConnectLogin() {
    let loginBtn = this.overviewCenterContent.querySelector(".openDashboard");
    if (userID != null) {
      if (account.image != null) {
        loginBtn.innerHTML = `<img loginBtnBeforeImg /><div>Dashboard</div><img src="../images/tooltips/link.svg" loginBtnAfterImg />`;
        loginBtn.querySelector("[loginBtnBeforeImg]").src = account.image;
      } else {
        loginBtn.innerHTML = `<img src="../images/profiles/defaultWhite.svg" defaultLoginBtnBeforeImg /><div accountuser>Dashboard</div><img src="../images/tooltips/link.svg" loginBtnAfterImg />`;
      }
      loginBtn.style.padding = "8px 14px 8px 8px";
      this.onResize();
      this.onBoundsChange(true);
    }
  }

  updateTheme() {
    if (getTheme() != "dark") {
      this.overviewCenterBackground.style.setProperty("--dotsBackground", "url(" + dotsblackBackdrop + ")");
    } else {
      this.overviewCenterBackground.style.setProperty("--dotsBackground", "url(" + dotswhiteBackdrop + ")");
    }
  }

  js(frame) {
    this.section = frame.querySelector(".section");
    this.sticky = frame.querySelector(".sticky");
    this.overviewBackdrop = this.sticky.querySelector(".overviewBackdrop");
    this.overviewCenterBackground = this.sticky.querySelector(".overviewCenterBackground");
    this.gradientA = this.overviewCenterBackground.querySelector(".gradientA");
    this.gradientB = this.overviewCenterBackground.querySelector(".gradientB");
    this.dotsBackground = this.overviewCenterBackground.querySelector(".background");
    this.overviewSurroundElements = this.sticky.querySelector(".overviewSurroundElements");

    this.scroll = this.section.querySelector(".scroll");
    this.overviewContent = this.scroll.querySelector(".overviewContent");
    this.overviewCenterContent = this.overviewContent.querySelector(".centerContent");
    this.headerSloganBottom = this.overviewCenterContent.querySelector(".headerSloganBottom");

    this.showcaseRig = this.sticky.querySelector(".showcaseRig");
    this.showcaseBackdrop = this.showcaseRig.querySelector(".showcaseBackdrop");
    this.showcaseCloseUpHolder = this.showcaseRig.querySelector(".showcaseCloseUpHolder");

    // Setup Variable Text:
    let waveManager = new VariableFontWeightWave("overviewHeaderText", this.parent.pipeline);
    waveManager.add(this.headerSloganBottom, "Everyone's Desk", {
      maxWeight: 800,
      waveOnStart: true
    });

    // Setup surround elements:
    this.setFrame(import("../showcase/SurroundElements"), this.overviewSurroundElements);

    // Handle Resize & Initial Bounds:
    this.parent.pipeline.subscribe("showcaseResize", "resize", () => {
      this.onResize();
      this.onBoundsChange(true);
    });
    this.onResize();
    this.onBoundsChange(true);

    // Handle Scroll Event:
    this.parent.pipeline.subscribe("showcaseScroll", "scroll", () => {
      this.onBoundsChange();
    });

    // Update account on load:
    this.parent.pipeline.subscribe("showcaseConnect", "connect", () => {
      this.updateConnectLogin();
    });
    this.updateConnectLogin();

    // Update theme:
    this.parent.pipeline.subscribe("showcaseTheme", "theme", () => {
      this.updateTheme();
    });
    this.updateTheme();
  }
}