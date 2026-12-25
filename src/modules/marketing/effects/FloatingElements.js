class FloatingElement {
  constructor(container, config = {}) {
    this.container = container;

    // Position is defined by the element's center point (% of container)
    this.baseX = config.x ?? 50;
    this.baseY = config.y ?? 50;

    // Size & base orientation
    this.width = config.width ?? 120;
    this.height = config.height ?? "auto";
    this.baseScale = config.scale ?? 1;
    this.baseRotateX = config.rotateX ?? 0;
    this.baseRotateY = config.rotateY ?? 0;
    this.baseRotateZ = config.baseRotateZ ?? config.rotateZ ?? 0;
    this.basePerspective = config.perspective ?? 900;

    // Resting vs. near-cursor vibrancy/effects
    this.baseOpacity = config.opacity ?? 0.5;
    this.hoverOpacity = config.hoverOpacity ?? 1;
    this.idleSaturate = config.idleSaturate ?? 0.8;
    this.idleBrightness = config.idleBrightness ?? 1;
    this.idleBlur = config.idleBlur ?? 2;

    // Barely-noticeable default float motion
    this.floatAmplitude = config.floatAmplitude ?? 2.5;
    this.floatSpeed = config.floatSpeed ?? 0.0008;
    this.idleRotAmplitude = config.idleRotAmplitude ?? 0.8;
    this.phase = config.phase ?? (Math.random() * Math.PI * 2);

    // Gentle cursor glide & tilt (no aggressive shoving)
    this.proximityRadius = config.proximityRadius ?? 400;
    this.swayStrength = config.swayStrength ?? 16;
    this.maxTiltDelta = config.maxTiltDelta ?? 10;
    this.maxSpinDelta = config.maxSpinDelta ?? 5;
    this.stiffness = config.stiffness ?? 0.06;
    this.damping = config.damping ?? 0.8;

    // How much scrolling since last pointermove attenuates proximity effect (px of scroll to zero out)
    this.scrollProximityDecayPx = config.scrollProximityDecayPx ?? 140;

    // Scroll flight, shrink & fade
    this.flyToCenter = config.flyToCenter ?? false;
    this.scrollFade = config.scrollFade ?? false;
    this.scrollShrink = config.scrollShrink ?? false;
    this.fadeOutEnd = config.fadeOutEnd ?? 0.5;
    this.pullStrength = config.pullStrength ?? 1;
    this.minFlightScale = config.minFlightScale ?? 0.1;
    this.scrollLerp = config.scrollLerp ?? 0.14;

    // Phase-based will-change settings
    // false = keep "transform, opacity, filter" promoted while in the hero zone
    // true  = keep "transform, opacity" by default and pre-warm "filter" near the cursor
    this.prewarmFilterOnly = config.prewarmFilterOnly ?? true;
    this.willChangePadding = config.willChangePadding ?? 150;
    this.willChangeCooldownMs = config.willChangeCooldownMs ?? 600;
    this._filterKeepAliveUntil = 0;

    // Runtime state
    this.scrollProgress = 0;
    this.renderedScrollProgress = 0;
    this.pointerX = null;
    this.pointerY = null;
    this.pointerScrollY = 0;
    this.currentScrollY = 0;

    this.offsetX = 0;
    this.offsetY = 0;
    this.velX = 0;
    this.velY = 0;

    this.tiltX = 0;
    this.tiltY = 0;
    this.tiltZ = 0;
    this.velTiltX = 0;
    this.velTiltY = 0;
    this.velTiltZ = 0;

    this.currentPerspective = this.basePerspective;
    this.currentFocus = 0;

    // Cached style strings to skip redundant DOM writes
    this._lastOpacity = "";
    this._lastVisibility = "";
    this._lastFilter = "";
    this._lastTransform = "";
    this._lastWillChange = "";

    this.el = this.#buildElement(config.svg ?? "");
    this.container.appendChild(this.el);
  }

  #buildElement(svgMarkup) {
    let wrapper = document.createElement("div");
    wrapper.style.position = "absolute";
    wrapper.style.left = "0";
    wrapper.style.top = "0";
    wrapper.style.width = typeof this.width === "number" ? `${this.width}px` : this.width;
    if (this.height !== "auto") {
      wrapper.style.height = typeof this.height === "number" ? `${this.height}px` : this.height;
    }
    wrapper.style.pointerEvents = "none";

    let initialWillChange = this.prewarmFilterOnly
      ? "transform, opacity"
      : "transform, opacity, filter";
    wrapper.style.willChange = initialWillChange;
    this._lastWillChange = initialWillChange;

    wrapper.innerHTML = svgMarkup;

    let svg = wrapper.querySelector("svg");
    if (svg != null) {
      svg.style.width = "100%";
      svg.style.height = "100%";
    }

    return wrapper;
  }

  #setOpacity(value) {
    if (value !== this._lastOpacity) {
      this._lastOpacity = value;
      this.el.style.opacity = value;
    }
  }

  #setVisibility(value) {
    if (value !== this._lastVisibility) {
      this._lastVisibility = value;
      this.el.style.visibility = value;
    }
  }

  #setFilter(value) {
    if (value !== this._lastFilter) {
      this._lastFilter = value;
      this.el.style.filter = value;
    }
  }

  #setTransform(value) {
    if (value !== this._lastTransform) {
      this._lastTransform = value;
      this.el.style.transform = value;
    }
  }

  #setWillChange(value) {
    if (value !== this._lastWillChange) {
      this._lastWillChange = value;
      this.el.style.willChange = value;
    }
  }

  inActiveZone() {
    return (
      !this.scrollFade ||
      this.scrollProgress < this.fadeOutEnd + 0.15 ||
      this.renderedScrollProgress < this.fadeOutEnd
    );
  }

  syncWillChange(now = performance.now()) {
    if (!this.inActiveZone()) {
      this.#setWillChange("auto");
      return;
    }

    let wantFilter =
      !this.prewarmFilterOnly ||
      this.currentFocus > 0.002 ||
      now < this._filterKeepAliveUntil;

    this.#setWillChange(
      wantFilter ? "transform, opacity, filter" : "transform, opacity"
    );
  }

  releaseWillChange() {
    this._filterKeepAliveUntil = 0;
    this.#setWillChange("auto");
  }

  setScrollProgress(progress, scrollY = 0, instant = false) {
    let clamped = Math.min(1, Math.max(0, progress));
    let changed = clamped !== this.scrollProgress;
    this.scrollProgress = clamped;
    this.currentScrollY = scrollY;

    if (instant || (!this.flyToCenter && !this.scrollFade && !this.scrollShrink)) {
      this.renderedScrollProgress = this.scrollProgress;
    }

    this.syncWillChange();
    return changed;
  }

  isScrolledOut() {
    return (
      this.scrollFade &&
      this.scrollProgress >= this.fadeOutEnd &&
      this.renderedScrollProgress >= this.fadeOutEnd
    );
  }

  setPointer(clientX, clientY, scrollY = this.currentScrollY) {
    this.pointerX = clientX;
    this.pointerY = clientY;
    this.pointerScrollY = scrollY;
  }

  clearPointer() {
    this.pointerX = null;
    this.pointerY = null;
  }

  snapToRest() {
    this.clearPointer();
    this.offsetX = 0;
    this.offsetY = 0;
    this.velX = 0;
    this.velY = 0;
    this.tiltX = 0;
    this.tiltY = 0;
    this.tiltZ = 0;
    this.velTiltX = 0;
    this.velTiltY = 0;
    this.velTiltZ = 0;
    this.currentPerspective = this.basePerspective;
    this.currentFocus = 0;
    this.renderedScrollProgress = this.scrollProgress;
  }

  #stepSpring(current, velocity, target, dtScale) {
    let force = (target - current) * this.stiffness * dtScale;
    let nextVel = (velocity + force) * Math.pow(this.damping, dtScale);
    return { value: current + nextVel * dtScale, velocity: nextVel };
  }

  hasActiveMotion() {
    return (
      Math.abs(this.renderedScrollProgress - this.scrollProgress) > 0.0005 ||
      Math.abs(this.velX) > 0.01 ||
      Math.abs(this.velY) > 0.01 ||
      Math.abs(this.velTiltX) > 0.01 ||
      Math.abs(this.velTiltY) > 0.01 ||
      Math.abs(this.velTiltZ) > 0.01 ||
      Math.abs(this.offsetX) > 0.05 ||
      Math.abs(this.offsetY) > 0.05 ||
      Math.abs(this.tiltX) > 0.02 ||
      Math.abs(this.tiltY) > 0.02 ||
      Math.abs(this.tiltZ) > 0.02 ||
      Math.abs(this.currentFocus) > 0.002 ||
      Math.abs(this.currentPerspective - this.basePerspective) > 0.5
    );
  }

  update(now, bounds, dtScale = 1) {
    if (!bounds.width || !bounds.height) return false;

    // Already completely faded out & settled: skip all trig, springs, and style writes
    if (this.isScrolledOut()) {
      this.#setOpacity("0");
      this.#setVisibility("hidden");
      this.syncWillChange(now);
      return false;
    }

    let scrollLerpFactor = 1 - Math.pow(1 - this.scrollLerp, dtScale);
    let scrollDiff = this.scrollProgress - this.renderedScrollProgress;
    if (Math.abs(scrollDiff) > 0.0005) {
      this.renderedScrollProgress += scrollDiff * scrollLerpFactor;
    } else {
      this.renderedScrollProgress = this.scrollProgress;
    }

    let p = this.renderedScrollProgress;

    // Hidden past fadeOutEnd: skip transform/filter updates while waiting or lerping back up
    if (this.scrollFade && p >= this.fadeOutEnd) {
      if (this.scrollProgress >= this.fadeOutEnd) {
        this.snapToRest();
      }
      this.#setOpacity("0");
      this.#setVisibility("hidden");
      this.syncWillChange(now);
      return this.scrollProgress < this.fadeOutEnd;
    }

    // 1. Subtle, slow idle drift
    let idleOffsetY = Math.sin(now * this.floatSpeed + this.phase) * this.floatAmplitude;
    let idleOffsetX = Math.cos(now * this.floatSpeed * 0.65 + this.phase) * (this.floatAmplitude * 0.55);
    let idleRotZ = Math.sin(now * this.floatSpeed * 0.8 + this.phase) * this.idleRotAmplitude;

    // 2. Base center before scroll pull
    let baseCenterX = (this.baseX / 100) * bounds.width + idleOffsetX;
    let baseCenterY = (this.baseY / 100) * bounds.height + idleOffsetY;

    // 3. Optional scroll pull toward container center
    let restX = baseCenterX;
    let restY = baseCenterY;

    if (this.flyToCenter == true) {
      let targetCenterX = bounds.width * 0.5;
      let targetCenterY = bounds.height * 0.5;
      let pull = p * this.pullStrength;
      restX = baseCenterX + (targetCenterX - baseCenterX) * pull;
      restY = baseCenterY + (targetCenterY - baseCenterY) * pull;
    }

    // 4. Gentle cursor glide, tilt, and vibrancy target (attenuated by scroll delta since last pointer move)
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let targetTiltZ = 0;
    let targetPerspective = this.basePerspective;
    let targetFocus = 0;

    if (this.pointerX !== null && this.pointerY !== null) {
      let deltaScrollY = Math.abs(this.currentScrollY - this.pointerScrollY);
      let scrollRetention =
        this.scrollProximityDecayPx > 0
          ? Math.max(0, 1 - deltaScrollY / this.scrollProximityDecayPx)
          : 1;

      if (scrollRetention > 0) {
        let screenCenterX = bounds.left + restX;
        let screenCenterY = bounds.top + restY;
        let dx = this.pointerX - screenCenterX;
        let dy = this.pointerY - screenCenterY;
        let dist = Math.hypot(dx, dy);

        let prewarmRadius = this.proximityRadius + this.willChangePadding;
        if (dist < prewarmRadius) {
          this._filterKeepAliveUntil = now + this.willChangeCooldownMs;
        }

        if (dist < this.proximityRadius) {
          let rawCloseness = 1 - dist / this.proximityRadius;
          let closeness = rawCloseness * rawCloseness * (3 - 2 * rawCloseness) * scrollRetention;

          let normX = dx / this.proximityRadius;
          let normY = dy / this.proximityRadius;

          targetOffsetX = normX * this.swayStrength * closeness;
          targetOffsetY = normY * this.swayStrength * closeness;

          targetTiltY = normX * this.maxTiltDelta * closeness;
          targetTiltX = -normY * this.maxTiltDelta * closeness;
          targetTiltZ = normX * this.maxSpinDelta * closeness;

          targetPerspective = this.basePerspective - closeness * 200;
          targetFocus = closeness;
        }
      }
    }

    let posX = this.#stepSpring(this.offsetX, this.velX, targetOffsetX, dtScale);
    let posY = this.#stepSpring(this.offsetY, this.velY, targetOffsetY, dtScale);
    this.offsetX = posX.value;
    this.velX = posX.velocity;
    this.offsetY = posY.value;
    this.velY = posY.velocity;

    let rotX = this.#stepSpring(this.tiltX, this.velTiltX, targetTiltX, dtScale);
    let rotY = this.#stepSpring(this.tiltY, this.velTiltY, targetTiltY, dtScale);
    let rotZ = this.#stepSpring(this.tiltZ, this.velTiltZ, targetTiltZ, dtScale);
    this.tiltX = rotX.value;
    this.velTiltX = rotX.velocity;
    this.tiltY = rotY.value;
    this.velTiltY = rotY.velocity;
    this.tiltZ = rotZ.value;
    this.velTiltZ = rotZ.velocity;

    let perspectiveFactor = 1 - Math.pow(1 - 0.12, dtScale);
    let focusFactor = 1 - Math.pow(1 - 0.1, dtScale);
    this.currentPerspective += (targetPerspective - this.currentPerspective) * perspectiveFactor;
    this.currentFocus += (targetFocus - this.currentFocus) * focusFactor;
    if (this.currentFocus < 0.001 && targetFocus === 0) {
      this.currentFocus = 0;
    }

    // Clean up imperceptible residuals once pointer is off and spring has settled
    if (this.pointerX === null && !this.hasActiveMotion()) {
      this.snapToRest();
    }

    let finalX = restX + this.offsetX;
    let finalY = restY + this.offsetY;

    let activeOpacity = this.baseOpacity + (this.hoverOpacity - this.baseOpacity) * this.currentFocus;
    let fadeRatio = this.scrollFade ? Math.min(1, p / Math.max(0.001, this.fadeOutEnd)) : 0;
    let opacity = activeOpacity * (1 - fadeRatio);

    this.#setOpacity(opacity.toFixed(3));
    this.#setVisibility(opacity <= 0.001 ? "hidden" : "visible");

    let saturate = this.idleSaturate + (1 - this.idleSaturate) * this.currentFocus;
    let brightness = this.idleBrightness + (1 - this.idleBrightness) * this.currentFocus;
    let blur = this.idleBlur * (1 - this.currentFocus);
    this.#setFilter(`saturate(${saturate.toFixed(2)}) brightness(${brightness.toFixed(2)}) blur(${blur.toFixed(2)}px)`);

    let shrinkFactor = this.scrollShrink ? 1 - p * (1 - this.minFlightScale) : 1;
    let finalScale = this.baseScale * shrinkFactor;

    // Keep transform format consistent so browsers never flip between 2D and 3D compositing mid-hover
    let transform = [
      `translate3d(${finalX.toFixed(1)}px, ${finalY.toFixed(1)}px, 0)`,
      "translate(-50%, -50%)",
      `perspective(${Math.round(this.currentPerspective)}px)`,
      `scale(${finalScale.toFixed(3)})`,
      `rotateX(${(this.baseRotateX + this.tiltX).toFixed(2)}deg)`,
      `rotateY(${(this.baseRotateY + this.tiltY).toFixed(2)}deg)`,
      `rotateZ(${(this.baseRotateZ + idleRotZ + this.tiltZ).toFixed(2)}deg)`,
    ].join(" ");

    this.syncWillChange(now);
    this.#setTransform(transform);
    return true;
  }

  destroy() {
    this.el.remove();
  }
}

export class FloatingElements {
  constructor(id, pipeline, options = {}) {
    this.id = id;
    this.pipeline = pipeline;
    this.container =
      typeof options.container === "string"
        ? document.querySelector(options.container)
        : options.container;

    // Small-viewport visibility (width AND height) & fade transition settings
    this.hideOnSmallScreens = options.hideOnSmallScreens ?? true;
    this.hideBelowWidth = options.hideBelowWidth ?? options.minBreakpoint ?? 1000;
    this.hideBelowHeight = options.hideBelowHeight ?? options.minHeight ?? 640;
    this.visibilityFadeDuration = options.visibilityFadeDuration ?? 250; // ms

    // Optional pause when browser window loses focus
    this.pauseOnBlur = options.pauseOnBlur ?? false;

    // External rAF loop support (used by Showcase to consolidate into one loop)
    this.externalLoop = options.externalLoop ?? false;
    this.onWake = typeof options.onWake === "function" ? options.onWake : null;

    // Shared phase-based will-change defaults forwarded to each element
    this.prewarmFilterOnly = options.prewarmFilterOnly ?? true;
    this.willChangePadding = options.willChangePadding ?? 150;
    this.willChangeCooldownMs = options.willChangeCooldownMs ?? 600;
    this.scrollLerp = options.scrollLerp ?? 0.14;

    // scrollDistance as a multiplier of window.innerHeight (e.g., 0.5 = 50vh, 1 = 100vh)
    this.scrollDistanceVh = options.scrollDistanceVh ?? options.scrollDistance ?? 1;
    this.flyToCenter = options.flyToCenter ?? false;
    this.scrollFade = options.scrollFade ?? false;
    this.scrollShrink = options.scrollShrink ?? false;
    this.offscreenMargin = options.offscreenMargin ?? 120;

    this.items = [];
    this.isVisible = true;
    this.isInViewport = true;
    this.isFocused =
      typeof document !== "undefined" && typeof document.hasFocus === "function"
        ? document.hasFocus()
        : true;
    this.bounds = { left: 0, top: 0, width: 0, height: 0 };
    this.rafId = null;
    this.lastRAFTime = null;
    this.sleepTimeoutId = null;
    this.isAwake = false;
    this.destroyed = false;

    if (this.container) {
      this.#initContainer();
      this.#measure();
      this.#updateVisibility(true);
      this.#updateScrollProgress();
      this.#subscribeEvents();
      this.wake();
    }
  }

  #initContainer() {
    let computed = getComputedStyle(this.container);
    if (computed.position === "static") {
      this.container.style.position = "relative";
    }
    this.container.style.pointerEvents = "none";
    this.container.style.transition = `opacity ${this.visibilityFadeDuration}ms ease, visibility ${this.visibilityFadeDuration}ms ease`;
  }

  #getScrollY() {
    return window.scrollY ?? window.pageYOffset ?? 0;
  }

  #hasAnyActiveMotion() {
    for (let item of this.items) {
      if (item.hasActiveMotion()) return true;
    }
    return false;
  }

  #allItemsScrolledOut() {
    if (this.items.length === 0) return true;
    for (let item of this.items) {
      if (!item.isScrolledOut()) return false;
    }
    return true;
  }

  #canRun() {
    if (this.destroyed) return false;
    let visibleOrFading = this.isVisible || this.sleepTimeoutId !== null;
    if (!visibleOrFading || !this.isInViewport || this.items.length === 0) {
      return false;
    }
    if (this.pauseOnBlur && !this.isFocused) {
      return this.#hasAnyActiveMotion();
    }
    return true;
  }

  #renderFrame(now = performance.now(), dtScale = 1) {
    let anyActive = false;
    for (let item of this.items) {
      if (item.update(now, this.bounds, dtScale)) {
        anyActive = true;
      }
    }
    return anyActive;
  }

  #subscribeEvents() {
    if (!this.pipeline || typeof this.pipeline.subscribe !== "function") return;

    this.pipeline.subscribe(this.id, "click_move", ({ event }) => {
      if (this.destroyed || !this.isVisible || !this.isInViewport || this.#allItemsScrolledOut()) return;
      let x = event?.clientX;
      let y = event?.clientY;
      if (typeof x !== "number" || typeof y !== "number") return;

      let scrollY = this.#getScrollY();
      for (let item of this.items) {
        item.setPointer(x, y, scrollY);
      }
      this.wake();
    });

    this.pipeline.subscribe(this.id, "click_leave", ({ event }) => {
      if (this.destroyed || this.#allItemsScrolledOut()) return;
      if (!event || event.relatedTarget == null) {
        for (let item of this.items) {
          item.clearPointer();
        }
        this.wake();
      }
    });

    if (!this.externalLoop) {
      this.pipeline.subscribe(this.id, "bounds_change", () => {
        if (this.destroyed) return;
        this.#measure();
        this.#updateScrollProgress();

        if (this.#canRun() && !this.#allItemsScrolledOut()) {
          this.wake();
        } else {
          this.sleep();
        }
      });
    }

    this.pipeline.subscribe(this.id, "resize", () => {
      if (this.destroyed) return;
      this.#measure();
      this.#updateVisibility(false);
      if (!this.externalLoop) {
        this.#updateScrollProgress();
      }
      if (this.isVisible) {
        this.#renderFrame();
      }

      if (this.#canRun() && !this.#allItemsScrolledOut()) {
        this.wake();
      } else if (this.sleepTimeoutId === null) {
        this.sleep();
      }
    });
  }

  #measure() {
    if (!this.container) return;
    let rect = this.container.getBoundingClientRect();
    let vh = window.innerHeight || 0;
    let vw = window.innerWidth || 0;
    let pad = this.offscreenMargin;

    this.bounds = {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };

    this.isInViewport =
      rect.bottom > -pad &&
      rect.top < vh + pad &&
      rect.right > -pad &&
      rect.left < vw + pad;
  }

  #applyContainerVisibilityStyles(shouldShow, instant = false) {
    if (!this.container || this.destroyed) return;

    if (this.sleepTimeoutId !== null) {
      clearTimeout(this.sleepTimeoutId);
      this.sleepTimeoutId = null;
    }

    if (instant) {
      this.container.style.transition = "none";
      this.container.style.opacity = shouldShow ? "1" : "0";
      this.container.style.visibility = shouldShow ? "visible" : "hidden";
      void this.container.offsetWidth;
      this.container.style.transition = `opacity ${this.visibilityFadeDuration}ms ease, visibility ${this.visibilityFadeDuration}ms ease`;
    } else {
      this.container.style.opacity = shouldShow ? "1" : "0";
      this.container.style.visibility = shouldShow ? "visible" : "hidden";
    }

    if (shouldShow) {
      let now = performance.now();
      for (let item of this.items) {
        item.syncWillChange(now);
      }
    } else if (instant) {
      for (let item of this.items) {
        item.releaseWillChange();
      }
      this.sleep();
    } else {
      this.sleepTimeoutId = setTimeout(() => {
        this.sleepTimeoutId = null;
        if (this.destroyed) return;
        if (!this.isVisible) {
          for (let item of this.items) {
            item.releaseWillChange();
          }
          this.sleep();
        }
      }, this.visibilityFadeDuration);
    }
  }

  #updateVisibility(instant = false) {
    if (!this.container) return;

    let tooNarrow = window.innerWidth < this.hideBelowWidth;
    let tooShort = window.innerHeight < this.hideBelowHeight;
    let shouldShow = !this.hideOnSmallScreens || (!tooNarrow && !tooShort);

    let changed = shouldShow !== this.isVisible;
    this.isVisible = shouldShow;

    if (changed || instant) {
      this.#applyContainerVisibilityStyles(shouldShow, instant);
    }
  }

  setWakeCallback(fn) {
    this.onWake = typeof fn === "function" ? fn : null;
  }

  setScrollProgress(progress, scrollY = this.#getScrollY(), instant = false) {
    let changed = false;
    for (let item of this.items) {
      if (item.setScrollProgress(progress, scrollY, instant)) {
        changed = true;
      }
    }
    if (instant && this.isVisible) {
      this.#renderFrame();
      return false;
    }
    return changed && this.#canRun() && !this.#allItemsScrolledOut();
  }

  setHideOnSmallScreens(
    enabled,
    belowWidth = this.hideBelowWidth,
    belowHeight = this.hideBelowHeight
  ) {
    this.hideOnSmallScreens = Boolean(enabled);
    this.hideBelowWidth = belowWidth;
    this.hideBelowHeight = belowHeight;
    this.#updateVisibility(false);
    if (this.isVisible) {
      this.#measure();
      if (!this.externalLoop) {
        this.#updateScrollProgress();
      }
      this.#renderFrame();
      this.wake();
    }
  }

  setFlyToCenter(enabled) {
    this.flyToCenter = Boolean(enabled);
    for (let item of this.items) {
      item.flyToCenter = this.flyToCenter;
    }
    this.#renderFrame();
    this.wake();
  }

  #getScrollDistancePx() {
    let vh = window.innerHeight || 1;
    return Math.max(1, this.scrollDistanceVh * vh);
  }

  #updateScrollProgress() {
    let scrollY = this.#getScrollY();
    let distancePx = this.#getScrollDistancePx();
    let progress = scrollY / distancePx;

    for (let item of this.items) {
      item.setScrollProgress(progress, scrollY);
    }
  }

  createElement(config = {}) {
    if (!this.container || this.destroyed) return null;

    let itemConfig = {
      flyToCenter: this.flyToCenter,
      scrollFade: this.scrollFade,
      scrollShrink: this.scrollShrink,
      prewarmFilterOnly: this.prewarmFilterOnly,
      willChangePadding: this.willChangePadding,
      willChangeCooldownMs: this.willChangeCooldownMs,
      scrollLerp: this.scrollLerp,
      ...config,
    };

    let item = new FloatingElement(this.container, itemConfig);
    this.items.push(item);

    // Reuse cached bounds from constructor/resize instead of forcing layout per item
    if (!this.bounds.width && !this.bounds.height) {
      this.#measure();
    }
    if (!this.externalLoop) {
      let scrollY = this.#getScrollY();
      item.setScrollProgress(scrollY / this.#getScrollDistancePx(), scrollY, true);
    }
    if (this.isVisible) {
      item.update(performance.now(), this.bounds, 1);
    } else {
      item.releaseWillChange();
    }
    this.wake();

    return item;
  }

  // Called directly by an external rAF loop (Showcase.js); returns true if more frames are needed
  step(now = performance.now(), dtScale = 1) {
    if (!this.#canRun()) {
      return false;
    }

    let anyActive = this.#renderFrame(now, dtScale);
    return anyActive || this.sleepTimeoutId !== null;
  }

  wake() {
    if (this.destroyed || !this.#canRun()) return;

    if (this.externalLoop) {
      if (this.onWake != null) {
        this.onWake();
      }
      return;
    }

    if (this.isAwake) return;
    this.isAwake = true;
    this.lastRAFTime = null;
    this.rafId = requestAnimationFrame(this.#tick);
  }

  sleep() {
    this.isAwake = false;
    this.lastRAFTime = null;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  #tick = (now) => {
    if (this.destroyed || !this.container?.isConnected) {
      this.destroy();
      return;
    }

    let dt = this.lastRAFTime == null ? 1 / 60 : Math.min(Math.max((now - this.lastRAFTime) / 1000, 0), 0.05);
    this.lastRAFTime = now;
    let dtScale = Math.min(Math.max(dt * 60, 0.1), 2.0);

    if (this.step(now, dtScale)) {
      this.rafId = requestAnimationFrame(this.#tick);
    } else {
      this.sleep();
    }
  };

  clear() {
    for (let item of this.items) {
      item.destroy();
    }
    this.items = [];
    this.sleep();
  }

  destroy() {
    if (this.destroyed) return;
    this.destroyed = true;
    if (this.sleepTimeoutId !== null) {
      clearTimeout(this.sleepTimeoutId);
      this.sleepTimeoutId = null;
    }
    this.onWake = null;
    this.clear();
  }
}