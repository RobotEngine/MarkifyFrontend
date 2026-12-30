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

    ".scrollCardRow": `position: relative; box-sizing: border-box; display: flex; gap: 24px; width: calc(100% - 8px); height: 506px; padding: 24px 28px; margin-top: 40px; overflow-x: auto; overflow-y: hidden`,
    ".scrollCardHolder": `display: flex; flex-shrink: 0; width: 350px; max-width: 74vw; height: 100%; justify-content: center; align-items: center; z-index: 2`,
    ".scrollCardHolder[sticky]": `position: sticky; left: 0; z-index: 1 !important`,
    ".scrollCardRowTitleHolder": `box-sizing: border-box; display: flex; flex-direction: column; width: 100%; padding: 0 32px; align-items: center`,
    ".scrollCardRowTitle": `box-sizing: border-box; width: 100%; font-size: clamp(16px, 5cqi, 24px); font-weight: 500; letter-spacing: 0.06em; line-height: 1.6`,
    ".scrollCardRowTitle > span[wave]": `font-family: var(--playfulFont); font-size: clamp(16px, 7cqi, 36px); color: var(--theme); letter-spacing: 0.02em; cursor: none`,
    ".scrollCardRowDetail": `box-sizing: border-box; width: 100%; margin-top: 32px; font-size: 16px; line-height: 150%; text-wrap: balance`,
    ".scrollCard": `position: relative; display: flex; flex-direction: column; width: 100%; height: 100%; background: var(--pageColor); border-radius: 24px`,
    ".scrollCard:after": `--shadowRadius: 8px; content: ""; position: absolute; width: 100%; height: 100%; left: 0; top: 0; box-shadow: inset 0 0 var(--shadowRadius) 0 rgba(var(--themeRGB), .3); border-radius: inherit; z-index: 3; pointer-events: none; transition: .2s`,
    ".scrollCard:hover:after": `--shadowRadius: 16px`,
    ".scrollCardBackground": `position: absolute; width: 100%; height: 100%; left: 0; top: 0; background-image: var(--dotsBackground); background-size: 24px 24px; background-position: center; opacity: 0.04; z-index: 1`,
    ".scrollCardTitleHolder": `box-sizing: border-box; display: flex; width: 100%; padding: 16px; justify-content: center; z-index: 2`,
    ".scrollCardTitle": `max-width: 100%; padding: 8px 14px; background: var(--pageColor); box-shadow: var(--lightShadow); border-radius: 26px; font-size: 20px; font-weight: 700; color: var(--theme); letter-spacing: 0.02em; transition: .2s`,
    ".scrollCard:hover .scrollCardTitle": `background: var(--theme); color: #fff`,
    ".scrollCardMediaHolder": `box-sizing: border-box; display: flex; flex: 1; width: 100%; min-height: 0; padding: 0 32px; justify-content: center; align-items: center; z-index: 2`,
    ".scrollCardMediaHolder > img": `width: 100%; height: 100%; object-fit: contain; transition: .2s`,
    ".scrollCard:hover .scrollCardMediaHolder > img": `transform: scale(1.04)`,
    ".scrollCardDetailHolder": `position: relative; box-sizing: border-box; display: flex; width: 100%; padding: 0 16px 16px; margin-top: 32px; background: var(--pageColor); z-index: 2`,
    ".scrollCardDetailHolder:after": `content: ""; position: absolute; width: 100%; height: 60px; left: 0; bottom: 100%; background: linear-gradient(0, var(--pageColor), transparent)`,
    ".scrollCardDetail": `width: 100%; font-size: 14px; line-height: 150%; text-wrap: balance`,
  };
  
  js(frame) {
    if (this.parent?.destroyed) return;

    this.section = frame.querySelector(".section");
    this.featuresRow = frame.querySelector(".scrollCardRow[features]");
    this.safetyRow = frame.querySelector(".scrollCardRow[safety]");

    // Setup Variable Text (shared manager owned by Launch-2.0.js):
    this.parent.waveManager.add(this.section.querySelector(".headerTitle > span"), "Dry-Erase Never Could", {
      maxWeight: 800
    });
    this.parent.waveManager.add(this.featuresRow.querySelector('.scrollCardRowTitle > span[wave="a"]'), "Collaboration", {
      maxWeight: 800
    });
    this.parent.waveManager.add(this.featuresRow.querySelector('.scrollCardRowTitle > span[wave="b"]'), "Classroom", {
      maxWeight: 800
    });
    this.parent.waveManager.add(this.safetyRow.querySelector('.scrollCardRowTitle > span[wave="a"]'), "Collaboration", {
      maxWeight: 800
    });
    this.parent.waveManager.add(this.safetyRow.querySelector('.scrollCardRowTitle > span[wave="b"]'), "Chaos", {
      maxWeight: 800
    });
  }
}