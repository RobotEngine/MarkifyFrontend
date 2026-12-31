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

import uploadresourcesImage from "@assets/marketing/launch/features/features/uploadresources.png?no-inline";
import sharewithpinImage from "@assets/marketing/launch/features/features/sharewithpin.png?no-inline";
import classcollaborationImage from "@assets/marketing/launch/features/features/classcollaboration.png?no-inline";
import selectionoftoolsImage from "@assets/marketing/launch/features/features/selectionoftools.png?no-inline";
import observemodeImage from "@assets/marketing/launch/features/features/observemode.png?no-inline";
import idleindicatorImage from "@assets/marketing/launch/features/features/idleindicator.png?no-inline";
import exportlessonsImage from "@assets/marketing/launch/features/features/exportlessons.png?no-inline";

import temporaryeditorImage from "@assets/marketing/launch/features/safety/temporaryeditor.png?no-inline";
import timelinehistoryImage from "@assets/marketing/launch/features/safety/timelinehistory.png?no-inline";
import advancedlockingImage from "@assets/marketing/launch/features/safety/advancedlocking.png?no-inline";
import tooltoggleImage from "@assets/marketing/launch/features/safety/tooltoggle.png?no-inline";
import pagehidingImage from "@assets/marketing/launch/features/safety/pagehiding.png?no-inline";

export class Frame {
  html = `
  <section class="section">
    <div class="sectionContent">
      <div class="header">
        <div class="headerTitle">Markify does what <span></span></div>
        <div class="headerDetail">True classroom innovation isn't substitution, but redefinition. Markify gives your class capabilities that go far beyond what's possible with a physical whiteboard.</div>
      </div>
    </div>
    <div class="sectionContent">
      <div class="scrollCardRow hideScroll" features>
        <div class="scrollCardHolder" sticky>
          <div class="scrollCardRowTitleHolder">
            <div class="scrollCardRowTitle"><span wave="a"></span> across the <span wave="b"></span></div>
            <div class="scrollCardRowDetail">Give every student a voice on a board that never runs out of space or needs to be erased.</div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Upload Resources</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${uploadresourcesImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">Import any PDF document, such as a worksheet or slide deck, directly into Markify to annotate as a class.</div>
            </div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Share with Pin</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${sharewithpinImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">Share lessons with a short pin code or link. Students can join without needing to login!</div>
            </div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Class Collaboration</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${classcollaborationImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">Markify's advanced real-time capabilities allow an entire class to work together on the same lesson.</div>
            </div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Selection of Tools</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${selectionoftoolsImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">Markify supports various tools that allow anyone to contribute, regardless of their device.</div>
            </div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Observe Mode</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${observemodeImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">Observe any member's screen position, watching them navigate and markup the lesson.</div>
            </div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Idle Indicator</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${idleindicatorImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">See if students are actively on Markify or viewing a different window.</div>
            </div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Export Lessons</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${exportlessonsImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">Anyone with access can download the lesson as a PDF to review later.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="sectionContent">
      <div class="scrollCardRow hideScroll" safety>
        <div class="scrollCardHolder" sticky>
          <div class="scrollCardRowTitleHolder">
            <div class="scrollCardRowTitle"><span wave="a"></span> without <span wave="b"></span></div>
            <div class="scrollCardRowDetail">Maintain complete visibility and classroom focus without having to hover over desks.</div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Temporary Editor</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${temporaryeditorImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">Only grant editing access to select students at a time, ensuring control at all times.</div>
            </div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Timeline History</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${timelinehistoryImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">View every change and its creator on a timeline. Rewind back to revert any changes made.</div>
            </div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Advanced Locking</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${advancedlockingImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">By default, students can only edit and delete elements they create.</div>
            </div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Tool Toggle</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${tooltoggleImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">Control which tools are enabled for students to use in the lesson.</div>
            </div>
          </div>
        </div>
        <div class="scrollCardHolder">
          <div class="scrollCard">
            <div class="scrollCardBackground"></div>
            <div class="scrollCardTitleHolder">
              <div class="scrollCardTitle">Page Hiding</div>
            </div>
            <div class="scrollCardMediaHolder">
              <img src="${pagehidingImage}" decoding="async" />
            </div>
            <div class="scrollCardDetailHolder">
              <div class="scrollCardDetail">Prevent students from jumping ahead in the lesson by hiding pages from student view.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="scrollCardCursor" aria-hidden="true">
      <div class="scrollCardCursorInner">
        <div class="scrollCardCursorIcon" back>${backArrowIcon}</div>
        <div class="scrollCardCursorIcon" next>${nextArrowIcon}</div>
      </div>
    </div>
  </section>
  `;

  static scoped = true;
  css = {
    ".section": `position: relative; display: flex; flex-direction: column; width: 100%; align-items: center; overflow-x: clip`,
    ".sectionContent": `position: relative; display: flex; flex-direction: column; width: 100%; max-width: var(--maxContentWidth); height: fit-content; overflow-x: clip; align-items: center`,
    ".header": `box-sizing: border-box; display: flex; flex-direction: column; width: 100%; padding: 32px; align-items: center`,
    ".headerTitle": `box-sizing: border-box; width: 100%; font-size: clamp(24px, 6cqi, 28px); font-weight: 500; letter-spacing: 0.06em; text-wrap: balance`,
    ".headerTitle > span": `font-family: var(--playfulFont); font-size: clamp(32px, 10cqi, 42px); color: var(--theme); letter-spacing: 0.02em; cursor: none`,
    ".headerDetail": `box-sizing: border-box; width: 100%; margin: 16px 0; font-size: 18px; line-height: 150%; text-wrap: balance`,

    ".scrollCardRow": `position: relative; box-sizing: border-box; display: flex; gap: 24px; width: calc(100% - 8px); height: 508px; padding: 24px 28px; margin-top: 40px; overflow-x: auto; overflow-y: hidden`,
    ".scrollCardRow[arrow-active]": `cursor: none; user-select: none; -webkit-user-select: none`,
    ".scrollCardRow[arrow-active] *": `cursor: none`,
    ".scrollCardHolder": `display: flex; flex-shrink: 0; width: 350px; max-width: 74vw; height: 100%; justify-content: center; align-items: center; z-index: 2`,
    ".scrollCardHolder[sticky]": `position: sticky; left: 0; z-index: 1 !important`,
    ".scrollCardRowTitleHolder": `box-sizing: border-box; display: flex; flex-direction: column; width: 100%; padding: 0 32px; align-items: center`,
    ".scrollCardRowTitle": `box-sizing: border-box; width: 100%; font-size: clamp(16px, 5cqi, 24px); font-weight: 500; letter-spacing: 0.06em; line-height: 1.6`,
    ".scrollCardRowTitle > span[wave]": `font-family: var(--playfulFont); font-size: clamp(16px, 7cqi, 36px); color: var(--theme); letter-spacing: 0.02em; cursor: none`,
    ".scrollCardRowDetail": `box-sizing: border-box; width: 100%; margin-top: 32px; font-size: 16px; line-height: 150%; text-wrap: balance`,
    ".scrollCard": `position: relative; display: flex; flex-direction: column; width: 100%; height: 100%; background: var(--pageColor); border-radius: 24px; justify-content: space-between; overflow: clip`,
    ".scrollCard:after": `--shadowRadius: 8px; content: ""; position: absolute; width: 100%; height: 100%; left: 0; top: 0; box-shadow: inset 0 0 var(--shadowRadius) 0 rgba(var(--themeRGB), .3); border-radius: inherit; z-index: 3; pointer-events: none; transition: .2s`,
    ".scrollCard:hover:after": `--shadowRadius: 16px`,
    ".scrollCardBackground": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background-image: var(--dotsBackground); background-size: 24px 24px; background-position: center; opacity: 0.04; z-index: 1`,
    ".scrollCardTitleHolder": `box-sizing: border-box; display: flex; width: 100%; padding: 16px; justify-content: center; z-index: 3`,
    ".scrollCardTitle": `max-width: 100%; padding: 8px 14px; background: var(--pageColor); box-shadow: var(--lightShadow); border-radius: 26px; font-size: 20px; font-weight: 700; color: var(--theme); letter-spacing: 0.02em; transition: .2s`,
    ".scrollCard:hover .scrollCardTitle": `background: var(--theme); color: #fff`,
    ".scrollCardMediaHolder": `position: absolute; box-sizing: border-box; display: flex; width: 100%; height: 100%; left: 0; top: 0; justify-content: center; align-items: center; z-index: 2`,
    ".scrollCardMediaHolder > img": `width: 100%; height: 100%; object-fit: contain; transition: .2s; -webkit-user-drag: none`,
    ".scrollCard:hover .scrollCardMediaHolder > img": `transform: scale(1.04)`,
    ".scrollCardDetailHolder": `position: relative; box-sizing: border-box; display: flex; width: 100%; padding: 8px 16px 16px; margin-top: 32px; background: var(--pageColor); z-index: 3`,
    ".scrollCardDetailHolder:after": `content: ""; position: absolute; width: 100%; height: 32px; left: 0; bottom: 100%; background: linear-gradient(0, var(--pageColor), transparent)`,
    ".scrollCardDetail": `width: 100%; font-size: 14px; line-height: 150%; text-wrap: balance`,

    ".scrollCardCursor": `position: absolute; width: 48px; height: 48px; left: 0; top: 0; visibility: hidden; pointer-events: none; transition: visibility 0s linear 0.18s; z-index: 10`,
    ".scrollCardCursor[show]": `visibility: visible; will-change: transform; transition: visibility 0s linear 0s`,
    ".scrollCardCursorInner": `position: relative; width: 100%; height: 100%; background: rgba(var(--background), .9); backdrop-filter: blur(4px); box-shadow: var(--darkShadow); opacity: 0; transform: scale(0.6); border-radius: 50%; transition: opacity 0.18s ease, transform 0.24s cubic-bezier(0.32, 0.72, 0, 1)`,
    ".scrollCardCursor[show] .scrollCardCursorInner": `opacity: 1; transform: scale(1)`,
    ".scrollCardCursor[show][pressed] .scrollCardCursorInner": `transform: scale(0.9); transition-duration: 0.1s`,
    ".scrollCardCursorIcon": `position: absolute; display: flex; width: 100%; height: 100%; left: 0; top: 0; justify-content: center; align-items: center; opacity: 0; pointer-events: none; z-index: 1; transition: opacity 0.14s ease, transform 0.2s cubic-bezier(0.32, 0.72, 0, 1)`,
    ".scrollCardCursorIcon[back]": `transform: translateX(6px)`,
    ".scrollCardCursorIcon[next]": `transform: translateX(-6px)`,
    '.scrollCardCursor[dir="left"] .scrollCardCursorIcon[back]': `opacity: 1; transform: translateX(0)`,
    '.scrollCardCursor[dir="right"] .scrollCardCursorIcon[next]': `opacity: 1; transform: translateX(0)`,
    ".scrollCardCursorIcon > svg": `display: block; width: 70%; height: 70%; flex-shrink: 0`
  };

  TITLE_FADE_CARD_RATIO = 0.5; // Fade/shrink title across half a card width
  TITLE_MIN_SCALE = 0.8;
  STOP_EDGE_SNAP_PX = 48;      // Merge stops very close to 0 or maxScroll into the edge
  STOP_DEADZONE_PX = 12;       // Skip stops essentially aligned with current scrollLeft

  rows = [];
  dirtyScrollRows = new Set();

  activeRow = null;
  _arrowActiveRow = null;
  cursorVisible = false;
  cursorDir = 0;
  cursorDirty = false;
  cursorNeedsHitTest = false;

  pointerX = null;
  pointerY = null;
  pointerType = null;
  pressedRow = null;
  pressedDir = 0;

  rafId = null;
  destroyed = false;
  _cleanups = [];

  #createRowController(rowEl) {
    let state = {
      el: rowEl,
      titleHolder: rowEl.querySelector(".scrollCardRowTitleHolder"),
      cards: Array.from(rowEl.querySelectorAll(".scrollCardHolder:not([sticky])")),
      cardWidth: 350,
      fadeDistance: 175,
      maxScroll: 0,
      stops: [0],
      animating: false,
      animStart: 0,
      animFrom: 0,
      animTo: 0,
      animDuration: 0,
      animDir: 0,
      _titleProgress: -1,
      _titleWillChange: ""
    };

    let cancelTween = () => {
      if (state.animating) {
        state.animating = false;
        state.animDir = 0;
      }
    };

    let onScroll = () => {
      if (this.destroyed) return;
      this.dirtyScrollRows.add(state);
      this.wakeRAF();
    };

    let onPointerEnterOrMove = (event) => {
      if (this.destroyed) return;
      this.pointerX = event.clientX;
      this.pointerY = event.clientY;
      this.pointerType = event.pointerType;

      if (event.pointerType !== "mouse") {
        this.hideCursor();
        return;
      }

      this.activeRow = state;
      this.cursorDirty = true;
      this.wakeRAF();
    };

    let onPointerLeave = () => {
      if (this.destroyed) return;
      if (this.activeRow === state) {
        this.hideCursor();
      } else if (this.pressedRow === state) {
        this.pressedRow = null;
        this.pressedDir = 0;
        this.cursor.removeAttribute("pressed");
      }
    };

    let onPointerDown = (event) => {
      if (this.destroyed || event.button !== 0 || event.pointerType !== "mouse") return;
      if (!this.cursorVisible || this.activeRow !== state) return;
      if (event.target.closest("a, button, input")) return;

      // Prevent accidental text highlighting / ghost image drags while clicking to scroll
      event.preventDefault();
      this.pressedRow = state;
      this.pressedDir = this.cursorDir;
      this.cursor.setAttribute("pressed", "");
    };

    let onPointerCancel = () => {
      if (this.pressedRow === state) {
        this.pressedRow = null;
        this.pressedDir = 0;
        this.cursor.removeAttribute("pressed");
      }
    };

    let onWheel = (event) => {
      if (event.deltaX !== 0 || event.shiftKey) {
        cancelTween();
      }
    };

    let onKeyDown = (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        cancelTween();
      }
    };

    rowEl.addEventListener("scroll", onScroll, { passive: true });
    rowEl.addEventListener("pointerenter", onPointerEnterOrMove, { passive: true });
    rowEl.addEventListener("pointermove", onPointerEnterOrMove, { passive: true });
    rowEl.addEventListener("pointerleave", onPointerLeave, { passive: true });
    rowEl.addEventListener("pointerdown", onPointerDown);
    rowEl.addEventListener("pointercancel", onPointerCancel, { passive: true });
    rowEl.addEventListener("wheel", onWheel, { passive: true });
    rowEl.addEventListener("touchstart", cancelTween, { passive: true });
    rowEl.addEventListener("keydown", onKeyDown, { passive: true });

    this._cleanups.push(() => {
      rowEl.removeEventListener("scroll", onScroll);
      rowEl.removeEventListener("pointerenter", onPointerEnterOrMove);
      rowEl.removeEventListener("pointermove", onPointerEnterOrMove);
      rowEl.removeEventListener("pointerleave", onPointerLeave);
      rowEl.removeEventListener("pointerdown", onPointerDown);
      rowEl.removeEventListener("pointercancel", onPointerCancel);
      rowEl.removeEventListener("wheel", onWheel);
      rowEl.removeEventListener("touchstart", cancelTween);
      rowEl.removeEventListener("keydown", onKeyDown);
    });

    return state;
  }

  measureRow(state) {
    let row = state.el;
    let rowRect = row.getBoundingClientRect();
    let clientW = row.clientWidth || 1;
    let maxScroll = Math.max(0, row.scrollWidth - clientW);
    state.maxScroll = maxScroll;

    let firstCard = state.cards[0];
    state.cardWidth = firstCard ? firstCard.offsetWidth : 350;
    state.fadeDistance = Math.max(1, state.cardWidth * this.TITLE_FADE_CARD_RATIO);

    // Precompute sorted, deduplicated scroll stops that center each card (plus 0 and maxScroll):
    let stops = [0];
    if (maxScroll > 1) {
      let currentScroll = row.scrollLeft;
      let originLeft = rowRect.left + row.clientLeft;

      for (let card of state.cards) {
        let cardRect = card.getBoundingClientRect();
        let cardLeft = cardRect.left - originLeft + currentScroll;
        let cardCenter = cardLeft + cardRect.width / 2;
        let target = Math.min(maxScroll, Math.max(0, Math.round(cardCenter - clientW / 2)));

        if (target < this.STOP_EDGE_SNAP_PX) {
          target = 0;
        } else if (maxScroll - target < this.STOP_EDGE_SNAP_PX) {
          target = Math.round(maxScroll);
        }

        if (target - stops[stops.length - 1] > 2) {
          stops.push(target);
        }
      }

      if (maxScroll - stops[stops.length - 1] > 2) {
        stops.push(Math.round(maxScroll));
      }
    }

    state.stops = stops;
  }

  measureAllRows() {
    for (let state of this.rows) {
      this.measureRow(state);
      this.updateRowTitle(state);
    }
  }

  updateRowTitle(state) {
    let titleHolder = state.titleHolder;
    if (titleHolder == null) return;

    let progress = Math.min(1, Math.max(0, state.el.scrollLeft / state.fadeDistance));
    if (Math.abs(progress - state._titleProgress) <= 0.0005) return;
    state._titleProgress = progress;

    let nextWillChange = progress > 0 && progress < 1 ? "transform, opacity" : "auto";
    if (nextWillChange !== state._titleWillChange) {
      state._titleWillChange = nextWillChange;
      titleHolder.style.willChange = nextWillChange;
    }

    if (progress <= 0.002) {
      titleHolder.style.opacity = "";
      titleHolder.style.transform = "";
      titleHolder.style.visibility = "";
      titleHolder.style.pointerEvents = "";
      return;
    }

    if (progress >= 0.995) {
      titleHolder.style.opacity = "0";
      titleHolder.style.transform = `scale(${this.TITLE_MIN_SCALE})`;
      titleHolder.style.visibility = "hidden";
      titleHolder.style.pointerEvents = "none";
      return;
    }

    let opacity = 1 - progress;
    let scale = 1 - (1 - this.TITLE_MIN_SCALE) * progress;
    titleHolder.style.opacity = opacity.toFixed(3);
    titleHolder.style.transform = `scale(${scale.toFixed(4)})`;
    titleHolder.style.visibility = "visible";
    titleHolder.style.pointerEvents = progress > 0.5 ? "none" : "";
  }

  getTargetScroll(state, dir) {
    let stops = state.stops;
    let maxScroll = state.maxScroll;
    if (maxScroll <= 1 || stops.length < 2) return null;

    // Chain rapid clicks in the same direction off animTo; if reversing mid-flight, use live scrollLeft
    let sameDir = state.animating && state.animDir === dir;
    let baseScroll = sameDir ? state.animTo : state.el.scrollLeft;

    if (dir > 0) {
      if (baseScroll >= maxScroll - 1) return null;
      for (let i = 0; i < stops.length; i++) {
        if (stops[i] > baseScroll + this.STOP_DEADZONE_PX) {
          return stops[i];
        }
      }
      return maxScroll;
    } else {
      if (baseScroll <= 1) return null;
      for (let i = stops.length - 1; i >= 0; i--) {
        if (stops[i] < baseScroll - this.STOP_DEADZONE_PX) {
          return stops[i];
        }
      }
      return 0;
    }
  }

  scrollRowByDirection(state, dir) {
    let target = this.getTargetScroll(state, dir);
    if (target == null) return;

    let from = state.el.scrollLeft;
    let dist = Math.abs(target - from);
    if (dist < 1) return;

    state.animating = true;
    state.animStart = performance.now();
    state.animFrom = from;
    state.animTo = target;
    state.animDir = dir;
    state.animDuration = Math.max(200, Math.min(480, 180 + dist * 0.6));
    this.wakeRAF();
  }

  hideCursor(keepActiveRow = false) {
    if (!keepActiveRow) {
      this.activeRow = null;
    }
    this.pressedRow = null;
    this.pressedDir = 0;

    if (this._arrowActiveRow != null) {
      this._arrowActiveRow.removeAttribute("arrow-active");
      this._arrowActiveRow = null;
    }
    if (this.cursor != null) {
      this.cursor.removeAttribute("show");
      this.cursor.removeAttribute("pressed");
    }
    this.cursorVisible = false;
    this.cursorDir = 0;
  }

  syncCursor(hitTest = false) {
    if (this.destroyed || this.pointerType !== "mouse" || this.pointerX === null || this.pointerY === null) {
      this.hideCursor();
      return;
    }

    let px = this.pointerX;
    let py = this.pointerY;
    let targetState = this.activeRow;
    let targetRect = null;
    let sectionRect = null;

    if (hitTest) {
      sectionRect = this.section.getBoundingClientRect();
      targetState = null;

      if (
        px >= sectionRect.left &&
        px <= sectionRect.right &&
        py >= sectionRect.top &&
        py <= sectionRect.bottom
      ) {
        for (let state of this.rows) {
          let rect = state.el.getBoundingClientRect();
          if (px >= rect.left && px <= rect.right && py >= rect.top && py <= rect.bottom) {
            // Confirm a fixed header/overlay isn't covering this point
            let hit = document.elementFromPoint(px, py);
            if (hit != null && hit.closest(".scrollCardRow") === state.el) {
              targetState = state;
              targetRect = rect;
            }
            break;
          }
        }
      }

      this.activeRow = targetState;
    }

    if (targetState == null || targetState.maxScroll <= 1) {
      this.hideCursor(targetState != null);
      return;
    }

    let rect = targetRect ?? targetState.el.getBoundingClientRect();
    if (px < rect.left || px > rect.right || py < rect.top || py > rect.bottom) {
      this.hideCursor();
      return;
    }

    let dir = px - rect.left >= rect.width / 2 ? 1 : -1;
    let canScroll = dir > 0
      ? targetState.el.scrollLeft < targetState.maxScroll - 1
      : targetState.el.scrollLeft > 1;

    if (!canScroll) {
      this.hideCursor(true);
      return;
    }

    if (sectionRect == null) {
      sectionRect = this.section.getBoundingClientRect();
    }
    let localX = px - sectionRect.left;
    let localY = py - sectionRect.top;
    this.cursor.style.transform = `translate3d(${localX}px, ${localY}px, 0) translate(-50%, -50%)`;

    if (dir !== this.cursorDir) {
      this.cursorDir = dir;
      this.cursor.setAttribute("dir", dir > 0 ? "right" : "left");
    }
    if (this._arrowActiveRow !== targetState.el) {
      if (this._arrowActiveRow != null) {
        this._arrowActiveRow.removeAttribute("arrow-active");
      }
      this._arrowActiveRow = targetState.el;
      targetState.el.setAttribute("arrow-active", "");
    }
    if (!this.cursorVisible) {
      this.cursorVisible = true;
      this.cursor.setAttribute("show", "");
    }
  }

  wakeRAF() {
    if (this.destroyed || this.rafId !== null) return;
    this.rafId = requestAnimationFrame((now) => this.tick(now));
  }

  tick(now) {
    this.rafId = null;
    if (this.destroyed) return;

    let needsNextFrame = false;

    if (this.dirtyScrollRows.size > 0) {
      let dirty = Array.from(this.dirtyScrollRows);
      this.dirtyScrollRows.clear();

      for (let state of dirty) {
        this.updateRowTitle(state);
        if (state === this.activeRow) {
          this.cursorDirty = true;
        }
      }
    }

    for (let state of this.rows) {
      if (!state.animating) continue;

      let t = Math.min(1, (now - state.animStart) / state.animDuration);
      let ease = 1 - Math.pow(1 - t, 3);
      state.el.scrollLeft = t >= 1 ? state.animTo : state.animFrom + (state.animTo - state.animFrom) * ease;
      this.updateRowTitle(state);

      if (state === this.activeRow) {
        this.cursorDirty = true;
      }

      if (t >= 1) {
        state.animating = false;
        state.animDir = 0;
      } else {
        needsNextFrame = true;
      }
    }

    if (this.cursorDirty) {
      let hitTest = this.cursorNeedsHitTest;
      this.cursorDirty = false;
      this.cursorNeedsHitTest = false;
      this.syncCursor(hitTest);
    }

    if (needsNextFrame && !this.destroyed) {
      this.rafId = requestAnimationFrame((ts) => this.tick(ts));
    }
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;

    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.hideCursor();
    this.dirtyScrollRows.clear();

    for (let cleanup of this._cleanups) {
      cleanup();
    }
    this._cleanups = [];
    this.rows = [];
  }

  js(frame) {
    if (this.parent?.destroyed) return;

    this.section = frame.querySelector(".section");
    this.cursor = this.section.querySelector(".scrollCardCursor");
    this.featuresRow = frame.querySelector(".scrollCardRow[features]");
    this.safetyRow = frame.querySelector(".scrollCardRow[safety]");

    // Setup Variable Text (shared manager owned by Launch-2.0.js):
    if (this.parent?.waveManager != null) {
      this.parent.waveManager.add(this.section.querySelector(".headerTitle > span"), "Dry-Erase Never Could", {
        maxWeight: 800
      });
      if (this.featuresRow != null) {
        this.parent.waveManager.add(this.featuresRow.querySelector('.scrollCardRowTitle > span[wave="a"]'), "Collaboration", {
          maxWeight: 800
        });
        this.parent.waveManager.add(this.featuresRow.querySelector('.scrollCardRowTitle > span[wave="b"]'), "Classroom", {
          maxWeight: 800
        });
      }
      if (this.safetyRow != null) {
        this.parent.waveManager.add(this.safetyRow.querySelector('.scrollCardRowTitle > span[wave="a"]'), "Collaboration", {
          maxWeight: 800
        });
        this.parent.waveManager.add(this.safetyRow.querySelector('.scrollCardRowTitle > span[wave="b"]'), "Chaos", {
          maxWeight: 800
        });
      }
    }

    // Automatically wire up every .scrollCardRow (works for any future rows added):
    this.rows = Array.from(frame.querySelectorAll(".scrollCardRow")).map((rowEl) =>
      this.#createRowController(rowEl)
    );
    this.measureAllRows();

    // Pipeline subscriptions:
    this.parent.pipeline.subscribe("featuresResize", "resize", () => {
      if (this.destroyed) return;
      this.measureAllRows();
      if (this.pointerType === "mouse" && this.pointerX !== null) {
        this.cursorDirty = true;
        this.cursorNeedsHitTest = true;
        this.wakeRAF();
      }
    });

    this.parent.pipeline.subscribe("featuresScroll", "scroll", () => {
      if (this.destroyed || this.pointerType !== "mouse" || this.pointerX === null) return;
      this.cursorDirty = true;
      this.cursorNeedsHitTest = true;
      this.wakeRAF();
    });

    this.parent.pipeline.subscribe("featuresPointerMove", "pointermove", ({ event }) => {
      if (this.destroyed || event == null) return;
      this.pointerX = event.clientX;
      this.pointerY = event.clientY;
      this.pointerType = event.pointerType;
      if (event.pointerType !== "mouse" && this.cursorVisible) {
        this.hideCursor();
      }
    });

    this.parent.pipeline.subscribe("featuresPointerUp", "pointerup", ({ event }) => {
      if (this.destroyed || this.pressedRow == null) return;
      let targetState = this.pressedRow;
      let targetDir = this.pressedDir;
      this.pressedRow = null;
      this.pressedDir = 0;
      this.cursor.removeAttribute("pressed");

      if (
        event?.button === 0 &&
        event?.pointerType === "mouse" &&
        this.activeRow === targetState &&
        this.cursorVisible
      ) {
        this.scrollRowByDirection(targetState, targetDir);
      }
    });

    this.parent.pipeline.subscribe("featuresPointerLeave", "click_leave", ({ event } = {}) => {
      if (this.destroyed) return;
      if (!event || event.relatedTarget == null) {
        this.hideCursor();
      }
    });
  }
}