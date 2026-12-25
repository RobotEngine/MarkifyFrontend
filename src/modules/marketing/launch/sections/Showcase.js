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

import nextArrowIcon from "@assets/lesson/timeline/next.svg?raw";
import backArrowIcon from "@assets/lesson/timeline/back.svg?raw";

import blurBackdrop from "@assets/backgrounds/cursorgradient.svg?no-inline";
import dotsblackBackdrop from "@assets/backgrounds/dotsblack.svg?no-inline";
import dotswhiteBackdrop from "@assets/backgrounds/dotswhite.svg?no-inline";

import classroomBackdrop from "@assets/marketing/launch/showcase/backgrounds/classroom.png?no-inline";
import laptopModel from "@assets/marketing/launch/showcase/laptop.svg?no-inline";
import deskModel from "@assets/marketing/launch/showcase/desk.svg?no-inline";

import starPenDrawing from "@assets/marketing/launch/showcase/drawings/star.svg?raw";
import smilePenDrawing from "@assets/marketing/launch/showcase/drawings/smile.svg?raw";

import accessibilityImage from "@assets/marketing/launch/showcase/images/accessibility.png?no-inline";
import collaboration1Image from "@assets/marketing/launch/showcase/images/collaboration1.png?no-inline";
import collaboration2Image from "@assets/marketing/launch/showcase/images/collaboration2.png?no-inline";
import interactivityImage from "@assets/marketing/launch/showcase/images/interactivity.png?no-inline";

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
          <img class="showcaseLaptop" src="${laptopModel}" />
          <img class="showcaseDesk" src="${deskModel}" />
          <div class="showcaseContent"></div>
        </div>
      </div>
      <div class="showcaseNav">
        <button class="showcaseNavButtonArrow" back title="Previous Showcase" disabled><div>${backArrowIcon}</div></button>
        <div class="showcaseNavButtonsContainer hideScroll">
          <button class="showcaseNavButton"><div>Annotation</div></button>
          <button class="showcaseNavButton"><div>Discussion</div></button>
          <button class="showcaseNavButton"><div>Socratic Seminar</div></button>
          <button class="showcaseNavButton"><div>Brainstorming</div></button>
          <button class="showcaseNavButton"><div>Notetaking</div></button>
          <button class="showcaseNavButton"><div>Diagramming</div></button>
        </div>
        <button class="showcaseNavButtonArrow" next title="Next Showcase"><div>${nextArrowIcon}</div></button>
      </div>
    </div>
    <div class="overviewContent">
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
        <div class="detailText">Markify brings every student onto a shared, real-time whiteboard. Give your class the freedom to collaborate while you keep full control over the lesson.</div>
        <div class="actionButtonHolder">
          <button class="openDashboard largeButton" openpage="app/dashboard"><div>Open Markify</div></button>
          <button class="openJoin largeButton" openpage="app/join">Join Lesson<img src="../images/tooltips/link.svg"></button>
        </div>
        <div class="headerPrice">Markify is <b>FREE</b> for educators and students.</div>
      </div>
    </div>
    <div class="purposeTrack">
      <div class="purposeSticky">
        <div class="purposeContent">
          <div class="purposeBackground"></div>
          <div class="purposeHeader">
            <div class="purposeHeaderVisuals">
              <div class="purposeHeaderVisual">${starPenDrawing}</div>
              <div class="purposeHeaderVisual">${smilePenDrawing}</div>
            </div>
            <div class="purposeHeaderContent">
              <div class="purposeHeaderContentTitle">A simple canvas for <span></span></div>
              <div class="purposeHeaderContentDetail">Designed to elevate your lessons without changing how you teach.</div>
            </div>
          </div>
          <div class="purposePageHolder">
            <div class="purposePage" style="--themeColorRGB: var(--redRGB)">
              <div class="purposePageTitle">Accessibility</div>
              <div class="purposePageSlogan">Every desk gets a front-row seat.</div>
              <div class="purposePageImage">
                <img src="${accessibilityImage}" decoding="async" />
              </div>
              <div class="purposePageSticky">
                <div class="purposePageStickyContent">Give every student an instant, clear view of the board right on their screen—regardless of where they're at in the room.</div>
                <div class="purposePageStickySignature">Chris</div>
              </div>
            </div>
            <div class="purposePage" style="--themeColorRGB: var(--blueRGB)">
              <div class="purposePageTitle">Collaboration</div>
              <div class="purposePageSlogan">Active participation, without the chaos.</div>
              <div class="purposePageImage">
                <img src="${collaboration1Image}" decoding="async" />
                <img src="${collaboration2Image}" decoding="async" />
              </div>
              <div class="purposePageSticky">
                <div class="purposePageStickyContent">Run whole-class and group discussions with real-time visibility and granular permission controls.</div>
                <div class="purposePageStickySignature">Emma</div>
              </div>
            </div>
            <div class="purposePage" style="--themeColorRGB: var(--greenRGB)">
              <div class="purposePageTitle">Interactivity</div>
              <div class="purposePageSlogan">Bring lessons to life.</div>
              <div class="purposePageImage">
                <img src="${interactivityImage}" decoding="async" />
              </div>
              <div class="purposePageSticky">
                <div class="purposePageStickyContent">Easily add interactivity to static board content. Drop in live widgets, external links, and interactive media onto any whiteboard.</div>
                <div class="purposePageStickySignature">Jeff</div>
              </div>
            </div>
          </div>
          <div class="purposeFadeOut"></div>
        </div>
      </div>
      <div class="purposeSpacer"></div>
    </div>
  </section>
  `;

  static scoped = true;
  css = {
    ".section": `position: relative; display: grid; grid-template-columns: minmax(0, 1fr); width: 100%; height: fit-content; min-height: 100vh; min-height: 100dvh; overflow-x: clip`,
    ".sticky, .overviewContent, .purposeTrack": `grid-area: 1 / 1; pointer-events: none`,

    ".sticky": `position: sticky; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); place-items: center; width: 100%; height: 100vh; height: 100dvh; left: 0; top: 0; background: var(--hover); overflow: clip; z-index: 1`,
    ".overviewBackdrop": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background: var(--pageColor); z-index: 1`,
    ".overviewBackdrop:after": `content: ""; position: absolute; width: 100%; height: 100%; left: 0; top: 0; background-image: url(${blurBackdrop}); background-position: center; background-size: cover; opacity: .3`,
    ".overviewCenterBackground": `position: absolute; max-width: var(--maxContentWidth); left: 0; top: 0; transform: translate3d(-50%, -50%, 0); z-index: 2`,
    ".overviewCenterBackground > .gradientA": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background: radial-gradient(var(--pageColor) 40%, transparent 60%)`,
    ".overviewCenterBackground > .gradientB": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background: radial-gradient(var(--hover) 40%, transparent 60%); opacity: 0`,
    ".overviewCenterBackground > .background": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background-image: var(--dotsBackground); background-size: 24px 24px; background-position: center; -webkit-mask-image: radial-gradient(black 20%, transparent 50%); mask-image: radial-gradient(black 30%, transparent 60%); opacity: 0.04; transform: translate3d(0, 0, 0)`,
    ".overviewSurroundElements": `position: absolute; width: var(--maxContentWidth); height: 100%; max-height: 800px; left: 50%; top: 50%; transform: translate(-50%, -50%); z-index: 4; overflow: clip`,

    ".overviewContent": `position: relative; box-sizing: border-box; display: flex; flex-direction: column; width: 100%; height: fit-content; min-height: 100vh; min-height: 100dvh; padding-top: var(--scrollOffset); justify-content: center; align-items: center; z-index: 3`,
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

    ".showcaseRig": `--ratio: 626 / 402; --maxWidth: 740px; position: relative; width: calc(100% - 32px); max-width: min(var(--maxWidth), max(120px, calc((100dvh - (var(--scrollOffset) * 2)) * var(--ratio)))); max-height: 100%; aspect-ratio: var(--ratio); visibility: hidden; z-index: 3`,
    ".showcaseBackdrop": `position: absolute; width: 500%; height: 246%; left: 50%; top: 50%; transform: translate3d(-50%, -50%, 0) scale(0.88); background-image: url(${classroomBackdrop}); background-position: center; background-size: contain; background-repeat: no-repeat; z-index: 1`,
    ".showcaseCloseUpHolder": `position: relative; width: 100%; height: 100%; container-type: inline-size; z-index: 2`,
    ".showcaseLaptop": `position: absolute; width: 128%; height: auto; left: 50%; top: 50%; transform: translate3d(-50%, -50%, 0) scale(0.72); z-index: 2`,
    ".showcaseDesk": `position: absolute; width: 184%; height: auto; left: 50%; top: 50%; transform: translate3d(-50%, -50%, 0) scale(0.72); z-index: 1`,
    //".showcaseLaptop > svg": `display: block; width: 100%; overflow: visible`,
    //".showcaseDesk > svg": `display: block; width: 100%`,
    ".showcaseContent": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background: var(--pageColor); border-radius: 2.11cqw; transform: scale(0.72); pointer-events: none; z-index: 3; overflow: clip`,
    ".showcaseNav": `--maxWidth: 939px; --bottomPosition: 24px; --navHeight: 50px; --spaceMargin: 8px; --gap: 6px; --fullWidth: min(var(--maxWidth), calc(100% - (var(--bottomPosition) * 2))); position: absolute; box-sizing: border-box; display: flex; gap: var(--gap); width: min(244px, var(--fullWidth)); height: calc(var(--navHeight) + (var(--spaceMargin) * 2)); left: 0; right: 0; bottom: calc(var(--bottomPosition) - var(--spaceMargin)); margin: 0 auto; border-radius: calc((var(--navHeight) / 2) + var(--spaceMargin)); opacity: 0; visibility: hidden; pointer-events: none; overflow: clip; transform: translate3d(0, 30px, 0) scale(0.92); justify-content: center; align-items: center; transition: transform 0.3s cubic-bezier(0.4, 0, 1, 1), width 0.28s cubic-bezier(0.4, 0, 1, 1), opacity 0.2s ease-in, visibility 0s linear 0.3s; z-index: 5`,
    ".showcaseNav[show]": `width: var(--fullWidth); opacity: 1; visibility: visible; pointer-events: all; transform: translate3d(0, 0, 0) scale(1); transition: transform 0.78s cubic-bezier(0.22, 2, 0.36, 1), width 0.78s cubic-bezier(0.32, 0.72, 0, 1) 0.08s, opacity 0.28s ease-out, visibility 0s linear 0s`,
    ".showcaseNavButtonArrow": `--scale: 1; position: relative; flex-shrink: 0; width: var(--navHeight); height: var(--navHeight); border-radius: calc(var(--navHeight) / 2); transition: opacity .2s`,
    ".showcaseNavButtonArrow:active": `--scale: .94 !important`,
    ".showcaseNavButtonArrow > div": `position: absolute; display: flex; width: 34px; height: 34px; left: 50%; top: 50%; transform: translate(-50%, -50%) scale(var(--scale)); background: var(--pageColor); box-shadow: var(--darkShadow); border-radius: 18px; justify-content: center; align-items: center; transition: .2s`,
    ".showcaseNavButtonArrow > div > svg": `width: 80%; height: 80%`,
    ".showcaseNavButtonsContainer": `box-sizing: border-box; display: flex; flex: 1; height: var(--navHeight); padding: 0 5px; background: var(--pageColor); box-shadow: var(--darkShadow); border-radius: calc(var(--navHeight) / 2); align-items: center; overflow-x: auto; overflow-y: clip`,
    ".showcaseNavButton": `--scale: 1; position: relative; box-sizing: border-box; flex-shrink: 0; height: var(--navHeight); padding: 0; border-radius: calc(var(--navHeight) / 2)`,
    ".showcaseNavButton:active": `--scale: .98 !important`,
    ".showcaseNavButton > div": `display: flex; padding: 6px 10px; margin: 0 4px; transform: scale(var(--scale)); background: var(--pageColor); box-shadow: inset var(--lightShadow); border-radius: 20px; justify-content: center; align-items: center; font-size: 16px; font-weight: 600; transition: .2s`,
    ".showcaseNavButton[selected] > div": `padding: 8px 12px !important; margin: 0 2px !important; background: var(--theme); color: #fff; box-shadow: var(--lightShadow) !important`,

    ".purposeTrack": `position: relative; width: 100%; height: fit-content; z-index: 2`,
    ".purposeSticky": `position: sticky; top: 0; left: 0; width: 100%; height: fit-content; visibility: hidden; pointer-events: none`,
    ".purposeContent": `position: relative; box-sizing: border-box; display: flex; flex-direction: column; width: 100%; min-height: 100vh; min-height: 100dvh; padding-top: var(--scrollOffset); background: var(--pageColor); opacity: 0; align-items: center`,
    ".purposeSpacer": `width: 100%; height: 0px`,
    ".purposeBackground": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background-image: var(--dotsBackground); background-size: 24px 24px; background-position: center; opacity: 0.04; z-index: 1`,
    ".purposeHeader": `--switch: 800px; --w: calc((100vw - var(--switch)) * 2000); --svgSize: 100px; --visualPad: 32px; --visualSize: calc(var(--svgSize) + (var(--visualPad) * 2)); --gap: 24px; --titleMax: 720px; position: relative; display: flex; flex-direction: column; width: 100%; max-width: var(--maxContentWidth); min-height: var(--visualSize); margin-top: 24px; align-items: center; z-index: 2`,
    ".purposeHeaderVisuals": `position: absolute; top: 0; left: 50%; transform: translateX(-50%); display: flex; width: 100%; max-width: calc(var(--titleMax) + ((var(--visualSize) + var(--gap)) * 2)); height: fit-content; justify-content: center; align-items: center; gap: clamp(0px, var(--w), calc(100% - (var(--visualSize) * 2))); pointer-events: none`,
    ".purposeHeaderVisual": `box-sizing: border-box; display: flex; flex-shrink: 0; width: var(--visualSize); height: var(--visualSize); padding: var(--visualPad); justify-content: center; align-items: center`,
    ".purposeHeaderVisual > svg": `width: var(--svgSize); height: var(--svgSize)`,
    ".purposeHeaderVisual:first-child > svg": `transform: rotateZ(-10deg)`,
    ".purposeHeaderVisual:last-child > svg": `transform: rotateZ(10deg)`,
    ".purposeHeaderContent": `box-sizing: border-box; display: flex; flex-direction: column; width: 100%; padding-top: clamp(0px, calc(var(--visualSize) - var(--w)), var(--visualSize)); align-items: center`,
    ".purposeHeaderContentTitle": `box-sizing: border-box; width: 100%; max-width: calc(var(--titleMax) + ((var(--visualSize) + var(--gap)) * 2)); padding-inline: clamp(16px, var(--w), calc(var(--visualSize) + var(--gap))); font-size: clamp(24px, 6cqi, 28px); font-weight: 500; letter-spacing: 0.06em; text-wrap: balance`,
    ".purposeHeaderContentTitle > span": `font-family: var(--playfulFont); font-size: clamp(32px, 10cqi, 42px); color: var(--theme); letter-spacing: 0.02em; cursor: none`,
    ".purposeHeaderContentDetail": `box-sizing: border-box; width: 100%; max-width: calc(var(--titleMax) + ((var(--visualSize) + var(--gap)) * 2)); padding-inline: clamp(16px, var(--w), calc(var(--visualSize) + var(--gap))); margin: 16px 0; font-size: 18px; line-height: 150%; text-wrap: balance`,
    ".purposePageHolder": `display: flex; flex-wrap: wrap; gap: 24px; width: calc(100% - 64px); max-width: var(--maxContentWidth); margin-top: 24px; justify-content: center; align-items: center; z-index: 2`,
    ".purposePage": `--themeColor: rgb(var(--themeColorRGB)); --shadow: 0 0 8px 0 rgba(var(--themeColorRGB), .3); position: relative; box-sizing: border-box; display: flex; flex-direction: column; width: 300px; max-width: calc(100vw - 64px); max-width: calc(100dvw - 64px); padding: 16px; align-items: center; background: var(--pageColor); border-radius: 16px; box-shadow: -1px 0px 8px rgba(0, 0, 0, .2)`,
    ".purposePage:before": `content: ""; position: absolute; width: 100%; height: 100%; left: 0; top: 0; background: var(--themeColor); opacity: .1; border-radius: inherit; z-index: 1`,
    ".purposePage:after": `content: ""; box-sizing: border-box; position: absolute; width: 100%; height: 100%; left: 0; top: 0; border: solid 4px var(--themeColor); border-radius: inherit; z-index: 1`,
    ".purposePageTitle": `max-width: 100%; padding: 10px 16px; background: var(--pageColor); box-shadow: inset var(--shadow); border-radius: 26px; font-size: 24px; font-weight: 700; color: var(--themeColor); letter-spacing: 0.04em; z-index: 2`,
    ".purposePageSlogan": `width: 100%; min-height: 50px; margin-top: 12px; font-size: 20px; font-weight: 600; color: var(--themeColor); line-height: 120%; font-style: italic; text-wrap: balance; align-content: center; z-index: 2`,
    ".purposePageImage": `box-sizing: border-box; display: flex; gap: 4px; width: 100%; padding: 8px; height: fit-content; margin: 12px 0; background: var(--pageColor); box-shadow: inset var(--shadow); border-radius: 16px; z-index: 2`,
    ".purposePageImage > img": `flex: 1; min-width: 0; height: 192px; object-fit: cover; border-radius: 4px`,
    ".purposePageImage > img:first-child": `border-top-left-radius: 8px !important; border-bottom-left-radius: 8px !important`,
    ".purposePageImage > img:last-child": `border-top-right-radius: 8px !important; border-bottom-right-radius: 8px !important`,
    ".purposePageSticky": `position: relative; box-sizing: border-box; display: flex; flex-direction: column; width: 214px; max-width: calc(100% - 24px); height: fit-content; min-height: 214px; padding: 16px; margin: 12px; background: var(--pageColor); box-shadow: 0px 0px 8px rgba(0, 0, 0, .2); border-radius: 16px; justify-content: space-between; z-index: 2`,
    ".purposePageSticky:before": `content: ""; position: absolute; width: 100%; height: 100%; left: 0; top: 0; background: var(--themeColor); opacity: .5; border-radius: inherit; z-index: 1`,
    ".purposePageStickyContent": `position: relative; width: 100%; height: fit-content; font-family: var(--playfulFont); font-size: 16px; text-align: left; line-height: 160%; z-index: 2`,
    ".purposePageStickySignature": `position: relative; width: 100%; height: fit-content; margin-top: 8px; font-size: 14px; font-weight: 600; text-align: right; opacity: .5; z-index: 2`,
    ".purposeFadeOut": `width: 100%; height: 200px; margin-top: auto; background: linear-gradient(0, var(--pageColor), transparent); z-index: 2`,
  };

  DOT_BACKGROUND_TILE_SIZE = 24;

  // Scroll pacing (multipliers of viewport height after fadeStart):
  STAGE2_ENTER_VH = 0.75;   // Hero -> stationary laptop finished
  STAGE2_DWELL_VH = 0.5;   // Laptop stays stationary & interactive for demos
  STAGE3_ZOOM_VH = .75;     // Laptop zooms outward & Section 3 zooms into viewport
  STAGE3_DWELL_VH = 0;   // Short pinned buffer at 1:1 before unsticking into normal scroll

  // Single unified scroll timeline (all stage progresses derive from renderedFadeScroll):
  renderedFadeScroll = 0;
  targetFadeScroll = 0;
  overviewOpacity = 1;
  showcaseProgress = 0;
  zoomOutProgress = 0;
  scrollRAF = null;
  lastRAFTime = null;
  fadeStart = 0;

  // Cached timeline offsets & geometry (updated only in onResize):
  stage2End = 0;
  dwellEnd = 0;
  zoomOutEnd = 0;
  zoomOutSpan = 1;
  unstickOffset = 0;
  vw = 1;
  vh = 1;
  baseScreenW = 1;
  baseScreenH = 1;
  baseScreenR = 0;
  exitScale = 1;
  laptopRasterScale = 1;
  deskRasterScale = 1;

  MAX_HARDWARE_PHYS_PX = 4096; // Prevents oversized GPU textures on ultrawide monitors

  floatingManager = null;
  _overviewVis = "visible";
  _showcaseVis = "hidden";
  _purposeState = "hidden";
  _isZoomedIn = false;
  _showDemoNav = false;

  destroyed = false;

  applyTimeline() {
    let s = this.renderedFadeScroll;

    // Derive all stage values from one scroll offset so stages stay locked in sequence:
    this.overviewOpacity = 1 - Math.min(s / Math.max(1, this.fixedHeight * 0.5), 1);
    this.showcaseProgress = Math.min(s / Math.max(1, this.stage2End), 1);
    this.zoomOutProgress = Math.min(Math.max((s - this.dwellEnd) / this.zoomOutSpan, 0), 1);

    this.applyOverviewOpacity();
    this.applyShowcase();
  }

  setOverviewWillChange(active) {
    let opacityVal = active ? "opacity" : "auto";
    this.overviewBackdrop.style.willChange = opacityVal;
    this.overviewContent.style.willChange = opacityVal;
    this.gradientA.style.willChange = opacityVal;
    this.gradientB.style.willChange = opacityVal;
    this.overviewCenterBackground.style.willChange = active ? "transform" : "auto";
    this.dotsBackground.style.willChange = active ? "opacity, transform" : "auto";
  }

  applyOverviewOpacity() {
    let opacity = this.overviewOpacity;
    let hidden = opacity <= 0.005;
    let vis = hidden ? "hidden" : "visible";

    if (vis !== this._overviewVis) {
      this._overviewVis = vis;
      this.overviewBackdrop.style.visibility = vis;
      this.overviewCenterBackground.style.visibility = vis;
      this.overviewContent.style.visibility = vis;
      this.setOverviewWillChange(!hidden);
    }
    if (hidden) return;

    this.overviewBackdrop.style.opacity = opacity;
    this.overviewContent.style.opacity = opacity;
    this.gradientA.style.opacity = opacity;
    this.gradientB.style.opacity = 1 - opacity;
    this.dotsBackground.style.opacity = 0.04 * opacity;
  }

  setShowcaseWillChange(active) {
    let value = active ? "transform" : "auto";
    this.showcaseBackdrop.style.willChange = value;
    this.showcaseLaptop.style.willChange = value;
    this.showcaseDesk.style.willChange = value;
    this.showcaseContent.style.willChange = value;
  }

  applyShowcase() {
    let p = this.showcaseProgress;
    let q = this.zoomOutProgress;

    // 0b. Show demo bar only when Stage 2 is fully visible and before Stage 3 zoom starts:
    let showDemoNav = p >= 0.995 && q <= 0.005;
    if (showDemoNav !== this._showDemoNav) {
      this._showDemoNav = showDemoNav;
      if (showDemoNav) {
        this.showcaseNav.setAttribute("show", "");
      } else {
        this.showcaseNav.removeAttribute("show");
      }
    }

    // 0. Update border of the page:
    let isZoomedIn = p > 0.005 && q >= 0.995;
    if (isZoomedIn !== this._isZoomedIn) {
      this._isZoomedIn = isZoomedIn;
      if (isZoomedIn) { // Computer screen finished zooming (Section 3 covers the full page)
        this.parent.interface.setAttribute("showoverlay", "");
      } else { // User scrolled back up (zooming back out / no longer full-screen)
        this.parent.interface.removeAttribute("showoverlay");
      }
    }

    // 1. Still in Stage 1 (top of page): hide laptop rig and Section 3 completely
    if (p <= 0.005) {
      if (this._showcaseVis !== "hidden") {
        this._showcaseVis = "hidden";
        this.showcaseRig.style.visibility = "hidden";
        this.showcaseContent.style.pointerEvents = "none";
        this.setShowcaseWillChange(false);
      }
      if (this._purposeState !== "hidden") {
        this._purposeState = "hidden";
        this.purposeSticky.style.visibility = "hidden";
        this.purposeSticky.style.pointerEvents = "none";
        this.purposeContent.style.opacity = "0";
        this.purposeContent.style.transform = "none";
        this.purposeContent.style.clipPath = "none";
        this.purposeContent.style.willChange = "auto";
      }
      return;
    }

    // 2. Zoom-out finished: hide rig, release clip-path/transform for native crisp scrolling
    if (q >= 0.995) {
      if (this._showcaseVis !== "hidden") {
        this._showcaseVis = "hidden";
        this.showcaseRig.style.visibility = "hidden";
        this.showcaseContent.style.pointerEvents = "none";
        this.setShowcaseWillChange(false);
      }
      if (this._purposeState !== "settled") {
        this._purposeState = "settled";
        this.purposeSticky.style.visibility = "visible";
        this.purposeSticky.style.pointerEvents = "all";
        this.purposeContent.style.opacity = "1";
        this.purposeContent.style.transformOrigin = "50% 0";
        this.purposeContent.style.transform = "none";
        this.purposeContent.style.clipPath = "none";
        this.purposeContent.style.willChange = "auto";
      }
      return;
    }

    // 3. Stage 2 entering, Stage 2 stationary dwell, or Stage 3 zooming in:
    if (this._showcaseVis !== "visible") {
      this._showcaseVis = "visible";
      this.showcaseRig.style.visibility = "visible";
      this.setShowcaseWillChange(true);
    }

    let rigOpacity = p * p;

    // Classroom backdrop zooms slower for depth and fades out during Stage 3:
    let backdropScale = (0.88 + 0.12 * p) * (1 + 0.45 * q);
    let backdropOpacity = rigOpacity * (1 - Math.min(q / 0.85, 1));
    this.showcaseBackdrop.style.transform = `translate3d(-50%, -50%, 0) scale(${backdropScale})`;
    this.showcaseBackdrop.style.opacity = backdropOpacity;

    // Laptop + desk + demo screen scale in (0.72 -> 1), hold at 1 during dwell, then grow past viewport corners:
    let enterScale = 0.72 + 0.28 * p;
    let closeUpScale = q > 0 ? enterScale * Math.pow(this.exitScale, q) : enterScale;

    // Divide by each image's pre-sized factor so they scale DOWN toward 1 instead of UP past 1:
    let laptopScale = closeUpScale / this.laptopRasterScale;
    let deskScale = closeUpScale / this.deskRasterScale;
    this.showcaseLaptop.style.transform = `translate3d(-50%, -50%, 0) scale(${laptopScale})`;
    this.showcaseDesk.style.transform = `translate3d(-50%, -50%, 0) scale(${deskScale})`;
    this.showcaseContent.style.transform = `scale(${closeUpScale})`;

    // Fade children directly to avoid allocating a giant group-opacity RenderPass on .showcaseRig:
    this.showcaseLaptop.style.opacity = rigOpacity;
    this.showcaseDesk.style.opacity = rigOpacity;
    this.showcaseContent.style.opacity = rigOpacity;

    // Hardware gently fades over the final stretch of zoom-out so exit is seamless:
    //let hardwareOpacity = 1 - Math.min(Math.max((q - 0.6) / 0.4, 0), 1);
    //this.showcaseLaptop.style.opacity = hardwareOpacity;
    //this.showcaseDesk.style.opacity = hardwareOpacity;

    // .showcaseContent (DEMOs) stays visible/interactive during Stage 2, then fades out into Section 3:
    //let demoOpacity = 1 - Math.min(Math.max((q - 0.1) / 0.4, 0), 1);
    ////this.showcaseContent.style.opacity = demoOpacity;
    //this.showcaseContent.style.visibility = demoOpacity <= 0.005 ? "hidden" : "";
    //this.showcaseContent.style.pointerEvents = p >= 0.95 && q <= 0.02 ? "all" : "none";

    // Section 3 remains completely hidden during Stage 2, then fades & zooms in inside the screen cutout:
    if (q <= 0.002) {
      if (this._purposeState !== "hidden") {
        this._purposeState = "hidden";
        this.purposeSticky.style.visibility = "hidden";
        this.purposeSticky.style.pointerEvents = "none";
        this.purposeContent.style.opacity = "0";
        this.purposeContent.style.transform = "none";
        this.purposeContent.style.clipPath = "none";
        this.purposeContent.style.willChange = "auto";
      }
      return;
    }

    if (this._purposeState !== "zooming") {
      this._purposeState = "zooming";
      this.purposeSticky.style.visibility = "visible";
      this.purposeSticky.style.pointerEvents = "none";
      this.purposeContent.style.willChange = "transform, opacity";
    }

    let s3Opacity = Math.min(q / 0.4, 1);

    let screenW = this.baseScreenW * closeUpScale;
    let screenH = this.baseScreenH * closeUpScale;
    let screenR = this.baseScreenR * closeUpScale;

    let clipW = Math.min(this.vw, screenW);
    let clipH = Math.min(this.vh, screenH);

    // Cover-scale guarantees Section 3 completely fills the clipped laptop screen at every frame:
    let s3Scale = Math.max(clipW / this.vw, clipH / this.vh);

    let insetX = Math.max(0, (this.vw - clipW / s3Scale) / 2);
    let insetY = Math.max(0, (this.vh - clipH / s3Scale) / 2);
    let localBottom = (this.vh + clipH / s3Scale) / 2;

    // Shrink corner radius as the bezel corners travel past the viewport edges:
    let leftOverflow = Math.max(0, (screenW - this.vw) / 2);
    let topOverflow = Math.max(0, (screenH - this.vh) / 2);
    let clipR = Math.max(0, screenR - Math.max(leftOverflow, topOverflow));
    let localR = clipR / s3Scale;

    this.purposeContent.style.opacity = s3Opacity;
    this.purposeContent.style.transformOrigin = `50% ${this.vh / 2}px`;
    this.purposeContent.style.transform = `scale(${s3Scale.toFixed(4)})`;
    this.purposeContent.style.clipPath = `inset(${insetY.toFixed(2)}px ${insetX.toFixed(2)}px calc(100% - ${localBottom.toFixed(2)}px) ${insetX.toFixed(2)}px round ${localR.toFixed(2)}px)`;
  }

  updateShowcaseNavigation(button) {
    if (button == null) {
      return;
    }

    if (this._showDemoNav) {
      let containerRect = this.showcaseNavButtonsContainer.getBoundingClientRect();
      let buttonRect = button.getBoundingClientRect();
      this.showcaseNavButtonsContainer.scrollTo({
        left: this.showcaseNavButtonsContainer.scrollLeft + (buttonRect.left - containerRect.left) - (containerRect.width / 2) + (buttonRect.width / 2),
        behavior: "smooth"
      });
    }

    if (this.currentShowcaseNavButton == button) {
      return;
    } else if (this.currentShowcaseNavButton != null) {
      this.currentShowcaseNavButton.removeAttribute("selected");
    }

    this.currentShowcaseNavButton = button;
    button.setAttribute("selected", "");

    if (button.previousElementSibling != null) {
      this.showcaseNavButtonArrowBack.removeAttribute("disabled");
    } else {
      this.showcaseNavButtonArrowBack.setAttribute("disabled", "");
    }
    if (button.nextElementSibling != null) {
      this.showcaseNavButtonArrowNext.removeAttribute("disabled");
    } else {
      this.showcaseNavButtonArrowNext.setAttribute("disabled", "");
    }

    // TODO: Update editor in displayed laptop screen!
  }

  wakeScrollRAF() {
    if (this.destroyed) return;
    if (this.scrollRAF == null) {
      this.scrollRAF = requestAnimationFrame((now) => this.scrollRefresh(now));
    }
  }

  scrollRefresh(now = performance.now()) {
    if (this.destroyed) {
      this.scrollRAF = null;
      this.lastRAFTime = null;
      return;
    }

    let dt = this.lastRAFTime == null ? 1 / 60 : Math.min(Math.max((now - this.lastRAFTime) / 1000, 0), 0.05);
    this.lastRAFTime = now;
    // Normalized to 60Hz (dtScale = 1 at 60fps)
    let dtScale = Math.min(Math.max(dt * 60, 0.1), 2.0);

    // Accelerate slightly once scroll passes zoomOutEnd so a single wheel tick finishes promptly:
    let baseLerp = this.targetFadeScroll >= this.zoomOutEnd ? 0.32 : 0.22;
    let scrollLerp = 1 - Math.pow(1 - baseLerp, dtScale);

    let needsNextFrame = false;

    // Unified timeline lerp (single source of truth for Stage 1, 2, and 3):
    let diff = this.targetFadeScroll - this.renderedFadeScroll;
    if (Math.abs(diff) > 0.5) {
      this.renderedFadeScroll += diff * scrollLerp;
      this.applyTimeline();
      needsNextFrame = true;
    } else if (this.renderedFadeScroll !== this.targetFadeScroll) {
      this.renderedFadeScroll = this.targetFadeScroll;
      this.applyTimeline();
    }

    // Surround floating elements (single consolidated rAF):
    if (this.floatingManager != null && this.floatingManager.step(now, dtScale)) {
      needsNextFrame = true;
    }

    if (needsNextFrame && !this.destroyed) {
      this.scrollRAF = requestAnimationFrame((ts) => this.scrollRefresh(ts));
    } else {
      this.scrollRAF = null;
      this.lastRAFTime = null;
    }
  }

  onBoundsChange(instant = false) {
    let scrollY = window.scrollY;

    // Shift fade/zoom progress so nothing starts until .centerContent clears the bottom edge:
    let fadeScroll = Math.max(scrollY - this.fadeStart, 0);
    this.targetFadeScroll = fadeScroll;

    let shouldSnap = instant;
    if (!shouldSnap) {
      let gap = this.targetFadeScroll - this.renderedFadeScroll;
      let absGap = Math.abs(gap);

      // 1. Hard deadline: once native scroll unsticks Section 3 (minus 4px DPI rounding cushion),
      //    never leave clip-path or transform lagging behind a scrolling Section 3.
      if (this.targetFadeScroll >= this.unstickOffset - 4) {
        shouldSnap = true;
      }
      // 2. Fast scroll / wheel fling reaching or passing zoomOutEnd: reveal Section 3 immediately
      //    while letting single ~100px wheel clicks finish smoothly.
      else if (this.targetFadeScroll >= this.zoomOutEnd && gap > Math.max(150, this.zoomOutSpan * 0.25)) {
        shouldSnap = true;
      }
      // 3. Large jump anywhere on the page (scrollbar drag, Page Down, Home/End, anchor):
      else if (absGap > this.fixedHeight * 0.6) {
        shouldSnap = true;
      }
      // 4. Quick jump back to the very top of the page:
      else if (this.targetFadeScroll <= 0 && this.renderedFadeScroll > this.fixedHeight * 0.25) {
        shouldSnap = true;
      }
    }

    // Keep position locked 1:1 with scroll directly on transform (avoids CSS var cascade):
    let overviewActive = this.renderedFadeScroll < this.fixedHeight * 0.5 || fadeScroll < this.fixedHeight * 0.5;
    if (instant || overviewActive) {
      this.overviewCenterBackground.style.transform = `translate3d(calc(${this.centerX}px - 50%), calc(${this.centerY - scrollY}px - 50%), 0)`;
      this.dotsBackground.style.transform = `translate3d(0, ${scrollY % this.DOT_BACKGROUND_TILE_SIZE}px, 0)`;
    }

    let floatingChanged = false;
    if (this.floatingManager != null) {
      floatingChanged = this.floatingManager.setScrollProgress(
        fadeScroll / Math.max(1, this.fixedHeight),
        scrollY,
        shouldSnap
      );
    }

    let prevRendered = this.renderedFadeScroll;
    if (shouldSnap) {
      this.renderedFadeScroll = this.targetFadeScroll;
      if (instant || this.renderedFadeScroll !== prevRendered) {
        this.applyTimeline();
      }
      if (instant && this.floatingManager != null) {
        this.wakeScrollRAF();
      }
    } else if (this.renderedFadeScroll !== this.targetFadeScroll || floatingChanged) {
      this.wakeScrollRAF();
    }
  }

  onResize() {
    this.fixedHeight = fixed.offsetHeight;

    let rect = this.overviewCenterContent.getBoundingClientRect();
    this.centerX = rect.left + (rect.width / 2) + window.scrollX;
    this.centerY = rect.top + (rect.height / 2) + window.scrollY;
    this.fadeStart = Math.max(0, rect.bottom + window.scrollY - this.fixedHeight);

    this.overviewCenterBackground.style.width = (rect.width * 2) + "px";
    this.overviewCenterBackground.style.height = (rect.height * 2) + "px";

    // Update spacer height BEFORE reading clientWidth / offsetWidth in case a scrollbar toggles:
    this.stage2End = this.fixedHeight * this.STAGE2_ENTER_VH;
    this.dwellEnd = this.stage2End + this.fixedHeight * this.STAGE2_DWELL_VH;
    this.zoomOutEnd = this.dwellEnd + this.fixedHeight * this.STAGE3_ZOOM_VH;
    this.zoomOutSpan = Math.max(1, this.zoomOutEnd - this.dwellEnd);
    this.unstickOffset = this.zoomOutEnd + this.fixedHeight * this.STAGE3_DWELL_VH;
    this.purposeSpacer.style.height = (this.fadeStart + this.unstickOffset) + "px";

    // Measure post-layout viewport & untransformed laptop dimensions:
    this.vw = this.sticky.clientWidth || window.innerWidth;
    this.vh = this.sticky.clientHeight || this.fixedHeight;
    this.baseScreenW = this.showcaseRig.offsetWidth || 1;
    this.baseScreenH = this.showcaseRig.offsetHeight || 1;
    this.baseScreenR = this.baseScreenW * 0.0211;

    let flatW = Math.max(1, this.baseScreenW - this.baseScreenR * 2);
    let flatH = Math.max(1, this.baseScreenH - this.baseScreenR * 2);
    this.exitScale = Math.max(this.vw / flatW, this.vh / flatH);

    // Round up to 0.25 steps so minor URL-bar height shifts don't re-rasterize SVGs mid-scroll:
    let dpr = Math.max(1, window.devicePixelRatio || 1);
    let targetScale = this.exitScale / dpr;
    let maxCssW = this.MAX_HARDWARE_PHYS_PX / dpr;
    let maxLaptopScale = Math.max(1, maxCssW / Math.max(1, this.baseScreenW * 1.28));
    let maxDeskScale = Math.max(1, maxCssW / Math.max(1, this.baseScreenW * 1.84));
    this.laptopRasterScale = Math.min(maxLaptopScale, Math.max(1, Math.ceil(targetScale * 4) / 4));
    this.deskRasterScale = Math.min(maxDeskScale, Math.max(1, Math.ceil(targetScale * 4) / 4));

    let laptopWidth = `${128 * this.laptopRasterScale}%`;
    let deskWidth = `${184 * this.deskRasterScale}%`;
    if (this.showcaseLaptop.style.width !== laptopWidth) {
      this.showcaseLaptop.style.width = laptopWidth;
    }
    if (this.showcaseDesk.style.width !== deskWidth) {
      this.showcaseDesk.style.width = deskWidth;
    }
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
      this.section.style.setProperty("--dotsBackground", "url(" + dotsblackBackdrop + ")");
    } else {
      this.section.style.setProperty("--dotsBackground", "url(" + dotswhiteBackdrop + ")");
    }
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    if (this.scrollRAF != null) {
      cancelAnimationFrame(this.scrollRAF);
      this.scrollRAF = null;
      this.lastRAFTime = null;
    }
    if (this.floatingManager != null) {
      this.floatingManager.destroy();
      this.floatingManager = null;
    }
  }

  js(frame) {
    if (this.destroyed) return;

    this.section = frame.querySelector(".section");
    this.sticky = frame.querySelector(".sticky");
    this.overviewBackdrop = this.sticky.querySelector(".overviewBackdrop");
    this.overviewCenterBackground = this.sticky.querySelector(".overviewCenterBackground");
    this.gradientA = this.overviewCenterBackground.querySelector(".gradientA");
    this.gradientB = this.overviewCenterBackground.querySelector(".gradientB");
    this.dotsBackground = this.overviewCenterBackground.querySelector(".background");
    this.overviewSurroundElements = this.sticky.querySelector(".overviewSurroundElements");

    this.overviewContent = this.section.querySelector(".overviewContent");
    this.overviewCenterContent = this.overviewContent.querySelector(".centerContent");
    this.headerSloganBottom = this.overviewCenterContent.querySelector(".headerSloganBottom");
    
    this.showcaseRig = this.sticky.querySelector(".showcaseRig");
    this.showcaseBackdrop = this.showcaseRig.querySelector(".showcaseBackdrop");
    this.showcaseCloseUpHolder = this.showcaseRig.querySelector(".showcaseCloseUpHolder");
    this.showcaseLaptop = this.showcaseCloseUpHolder.querySelector(".showcaseLaptop");
    this.showcaseDesk = this.showcaseCloseUpHolder.querySelector(".showcaseDesk");
    this.showcaseContent = this.showcaseCloseUpHolder.querySelector(".showcaseContent");
    this.showcaseNav = this.sticky.querySelector(".showcaseNav");
    this.showcaseNavButtonsContainer = this.showcaseNav.querySelector(".showcaseNavButtonsContainer");
    this.showcaseNavButtonArrowBack = this.showcaseNav.querySelector(".showcaseNavButtonArrow[back]");
    this.showcaseNavButtonArrowNext = this.showcaseNav.querySelector(".showcaseNavButtonArrow[next]");

    this.purposeTrack = this.section.querySelector(".purposeTrack");
    this.purposeSticky = this.purposeTrack.querySelector(".purposeSticky");
    this.purposeContent = this.purposeSticky.querySelector(".purposeContent");
    this.purposeSpacer = this.purposeTrack.querySelector(".purposeSpacer");

    // Setup Variable Text (shared manager owned by Launch-2.0.js):
    this.parent.waveManager.add(this.headerSloganBottom, "Everyone's Desk", {
      maxWeight: 800,
      waveOnStart: true
    });
    this.parent.waveManager.add(this.purposeContent.querySelector(".purposeHeaderContentTitle > span"), "Collaborative Joy", {
      maxWeight: 800
    });

    // Listen once for SurroundElements' FloatingElements manager BEFORE calling setFrame:
    this.overviewSurroundElements.addEventListener("floatingElementsReady", (event) => {
      if (this.destroyed) {
        event.detail?.destroy?.();
        return;
      }
      this.floatingManager = event.detail;
      this.floatingManager.setWakeCallback(() => this.wakeScrollRAF());
      if (this.fixedHeight) {
        let fadeScroll = Math.max(window.scrollY - this.fadeStart, 0);
        this.floatingManager.setScrollProgress(
          fadeScroll / Math.max(1, this.fixedHeight),
          window.scrollY,
          true
        );
      }
      this.wakeScrollRAF();
    });

    // Setup surround elements:
    this.setFrame(import("../showcase/SurroundElements"), this.overviewSurroundElements);

    // Handle showcase DEMO button switcher:
    this.showcaseNavButtonsContainer.addEventListener("click", (event) => {
      let button = event.target.closest(".showcaseNavButton");
      if (button != null) {
        this.updateShowcaseNavigation(button);
      }
    });
    this.showcaseNavButtonArrowBack.addEventListener("click", () => {
      if (this.currentShowcaseNavButton != null) {
        this.updateShowcaseNavigation(this.currentShowcaseNavButton.previousElementSibling);
      }
    });
    this.showcaseNavButtonArrowNext.addEventListener("click", () => {
      if (this.currentShowcaseNavButton != null) {
        this.updateShowcaseNavigation(this.currentShowcaseNavButton.nextElementSibling);
      }
    });
    this.updateShowcaseNavigation(this.showcaseNavButtonsContainer.firstElementChild);

    // Handle Resize & Initial Bounds:
    this.parent.pipeline.subscribe("showcaseResize", "resize", () => {
      if (this.destroyed) return;
      this.onResize();
      this.onBoundsChange(true);
    });
    this.onResize();
    this.onBoundsChange(true);

    // Handle Scroll Event:
    this.parent.pipeline.subscribe("showcaseScroll", "scroll", () => {
      if (this.destroyed) return;
      this.onBoundsChange();
    });

    // Update account on load:
    this.parent.pipeline.subscribe("showcaseConnect", "connect", () => {
      if (this.destroyed) return;
      this.updateConnectLogin();
    });
    this.updateConnectLogin();

    // Update theme:
    this.parent.pipeline.subscribe("showcaseTheme", "theme", () => {
      if (this.destroyed) return;
      this.updateTheme();
    });
    this.updateTheme();
  }
}