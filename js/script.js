// GSAP 플러그인 등록
gsap.registerPlugin(ScrollTrigger);

// JS 클래스 추가
document.documentElement.classList.add("js");

// DOM ELEMENTS
const heroIntro = document.getElementById("hero-intro");
const heroContent = document.querySelector(".hero-content");
const blurItems = document.querySelectorAll(".blurtext .blur-item");
const blurtext = document.querySelector(".blurtext");
const expandingCircle = document.querySelector(".expanding-circle");
const bgBlack = document.querySelector(".bg-black");
const typingContainer = document.querySelector(".typing-container");
const typingItem = document.querySelector(".typing-item");
const driftContainer = document.querySelector(".drift-container");
const drift = document.querySelector(".drift");
const scrollHint = document.querySelector(".scroll-hint");
const aboutSection = document.getElementById("about");
const aboutTitle = document.querySelector(".about-title strong");
const aboutListItems = document.querySelectorAll(".about-list li");
const aboutRight = document.querySelector(".about-right");
const projectsSection = document.getElementById("projects");

let introAnimationDone = false;
let typingStarted = false;
let dominoStarted = false;

// ========== HERO INTRO ==========
function initHeroIntro() {
  function startTextAnimation() {
    blurItems[0].classList.add("active");
    setTimeout(() => {
      blurItems[0].classList.remove("active");
      blurItems[0].classList.add("past");
      blurItems[1].classList.add("active");
      setTimeout(() => {
        introAnimationDone = true;
      }, 800);
    }, 1500);
  }
  setTimeout(startTextAnimation, 500);
}

function startTyping() {
  if (typingStarted) return;
  typingStarted = true;
  const text = "PARK BO RAM";
  typingItem.innerHTML = "";
  text.split("").forEach((char) => {
    const charSpan = document.createElement("span");
    charSpan.className = "char";
    charSpan.textContent = char === " " ? "\u00A0" : char;
    typingItem.appendChild(charSpan);
  });
  const newCursor = document.createElement("span");
  newCursor.className = "cursor";
  typingItem.appendChild(newCursor);
  gsap.to(typingContainer, { opacity: 1, duration: 0.5, ease: "power2.out" });
  const chars = typingItem.querySelectorAll(".char");
  chars.forEach((char, i) => {
    setTimeout(() => {
      char.classList.add("typed");
    }, i * 180);
  });
}

function initDriftEffect() {
  const text = drift.textContent;
  const letters = text.split("");
  drift.innerHTML = "";
  letters.forEach((char) => {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char;
    drift.appendChild(span);
  });
}

function triggerDominoEffect() {
  if (dominoStarted) return;
  dominoStarted = true;
  gsap.to(driftContainer, {
    opacity: 1,
    y: 120,
    duration: 0.4,
    ease: "bounce.out",
  });
  const spans = document.querySelectorAll(".drift span");
  const max = 70,
    factor = 1.3,
    length = spans.length;
  const ratio = max / Math.pow(factor, length - 1);
  spans.forEach((span, i) => {
    if (i > 0) {
      setTimeout(() => {
        const rotation = Math.pow(factor, i) * ratio;
        span.style.transform = `rotate(${rotation}deg)`;
      }, 400 + 50 * i);
    }
  });
}

function initScrollAnimation() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: heroIntro,
      start: "top top",
      end: "bottom bottom",
      pin: heroContent,
      pinSpacing: false,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        if (progress > 0.01) expandingCircle.classList.add("show");
        if (progress > 0.02) scrollHint.classList.add("hide");
        else scrollHint.classList.remove("hide");
        if (progress > 0.2) {
          scrollHint.classList.add("dark");
          bgBlack.style.background = "#fff";
        } else {
          scrollHint.classList.remove("dark");
          bgBlack.style.background = "#0a0a0a";
        }
        if (progress > 0.45 && !typingStarted) startTyping();
        if (progress > 0.65 && !dominoStarted) triggerDominoEffect();
      },
    },
  });
  tl.to(blurtext, { opacity: 0, duration: 0.1, ease: "power2.out" }, 0.1);
  tl.to(
    expandingCircle,
    { scale: 60, duration: 0.25, ease: "power1.inOut" },
    0
  );
  tl.to(typingContainer, { y: -60, duration: 0.35, ease: "power2.out" }, 0.45);
}

// ========== 3. ABOUT SECTION ==========
function initAboutAnimation() {
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.3,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
      }
    });
  }, observerOptions);

  if (aboutTitle) observer.observe(aboutTitle);
  aboutListItems.forEach((item) => observer.observe(item));
  if (aboutRight) observer.observe(aboutRight);
}

// ========== SLIDESHOW (대각선 슬라이드) ==========
const getMousePos = (e) => {
  let posx = 0,
    posy = 0;
  if (!e) e = window.event;
  if (e.pageX || e.pageY) {
    posx = e.pageX;
    posy = e.pageY;
  } else if (e.clientX || e.clientY) {
    posx =
      e.clientX +
      document.body.scrollLeft +
      document.documentElement.scrollLeft;
    posy =
      e.clientY + document.body.scrollTop + document.documentElement.scrollTop;
  }
  return { x: posx, y: posy };
};

const getRandomInt = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
const lineEq = (y2, y1, x2, x1, currentVal) => {
  const m = (y2 - y1) / (x2 - x1);
  const b = y1 - m * x1;
  return m * currentVal + b;
};

const chars = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  ".",
  ":",
  ",",
  "^",
];
const charsTotal = chars.length;

const charming = (el) => {
  const text = el.textContent;
  el.innerHTML = "";
  text.split("").forEach((char, i) => {
    const span = document.createElement("span");
    span.className = "char" + (i + 1);
    span.textContent = char;
    el.appendChild(span);
  });
};

const randomizeLetters = (letters) => {
  return new Promise((resolve) => {
    const lettersTotal = letters.length;
    let cnt = 0;
    letters.forEach((letter, pos) => {
      let loopTimeout;
      const loop = () => {
        letter.innerHTML = chars[getRandomInt(0, charsTotal - 1)];
        loopTimeout = setTimeout(loop, getRandomInt(50, 500));
      };
      loop();
      const timeout = setTimeout(() => {
        clearTimeout(loopTimeout);
        letter.style.opacity = 1;
        letter.innerHTML = letter.dataset.initial;
        ++cnt;
        if (cnt === lettersTotal) resolve();
      }, pos * lineEq(40, 0, 8, 200, lettersTotal));
    });
  });
};

const disassembleLetters = (letters) => {
  return new Promise((resolve) => {
    const lettersTotal = letters.length;
    let cnt = 0;
    letters.forEach((letter, pos) => {
      setTimeout(() => {
        letter.style.opacity = 0;
        ++cnt;
        if (cnt === lettersTotal) resolve();
      }, pos * 30);
    });
  });
};

class Slide {
  constructor(el) {
    this.DOM = { el: el };
    this.DOM.imgWrap = this.DOM.el.querySelector(".slide__img-wrap");
    this.DOM.img = this.DOM.imgWrap.querySelector(".slide__img");
    this.DOM.texts = {
      wrap: this.DOM.el.querySelector(".slide__title-wrap"),
      title: this.DOM.el.querySelector(".slide__title"),
      number: this.DOM.el.querySelector(".slide__number"),
      side: this.DOM.el.querySelector(".slide__side"),
    };
    charming(this.DOM.texts.title);
    charming(this.DOM.texts.side);
    this.DOM.titleLetters = Array.from(
      this.DOM.texts.title.querySelectorAll("span")
    ).sort(() => 0.5 - Math.random());
    this.DOM.sideLetters = Array.from(
      this.DOM.texts.side.querySelectorAll("span")
    ).sort(() => 0.5 - Math.random());
    this.DOM.titleLetters.forEach(
      (letter) => (letter.dataset.initial = letter.innerHTML)
    );
    this.DOM.sideLetters.forEach(
      (letter) => (letter.dataset.initial = letter.innerHTML)
    );
    this.calcSizes();
    this.calcTransforms();
    this.initEvents();
  }

  calcSizes() {
    this.width = this.DOM.imgWrap.offsetWidth;
    this.height = this.DOM.imgWrap.offsetHeight;
  }

  calcTransforms() {
    this.transforms = [
      {
        x: -1 * (winsize.width / 2 + this.width),
        y: -1 * (winsize.height / 2 + this.height),
        rotation: -30,
      },
      {
        x: -1 * (winsize.width / 2 - this.width / 3),
        y: -1 * (winsize.height / 2 - this.height / 3),
        rotation: 0,
      },
      { x: 0, y: 0, rotation: 0 },
      {
        x: winsize.width / 2 - this.width / 3,
        y: winsize.height / 2 - this.height / 3,
        rotation: 0,
      },
      {
        x: winsize.width / 2 + this.width,
        y: winsize.height / 2 + this.height,
        rotation: 30,
      },
      {
        x: -1 * (winsize.width / 2 - this.width / 2 - winsize.width * 0.075),
        y: 0,
        rotation: 0,
      },
    ];
  }

  initEvents() {
    this.mouseenterFn = () => {
      if (!this.isPositionedCenter() || !allowTilt) return;
      clearTimeout(this.mousetime);
      this.mousetime = setTimeout(() => {
        gsap.to(this.DOM.img, {
          duration: 0.8,
          ease: "power3.out",
          scale: 1.1,
        });
      }, 40);
    };

    this.mousemoveFn = (ev) =>
      requestAnimationFrame(() => {
        if (!allowTilt || !this.isPositionedCenter()) return;
        this.tilt(ev);
      });

    this.mouseleaveFn = () =>
      requestAnimationFrame(() => {
        if (!allowTilt || !this.isPositionedCenter()) return;
        clearTimeout(this.mousetime);
        gsap.to([this.DOM.imgWrap, this.DOM.texts.wrap], {
          duration: 1.8,
          ease: "power4.out",
          x: 0,
          y: 0,
          rotationX: 0,
          rotationY: 0,
        });
        gsap.to(this.DOM.img, { duration: 1.8, ease: "power4.out", scale: 1 });
      });

    this.resizeFn = () => {
      this.calcSizes();
      this.calcTransforms();
    };

    this.DOM.imgWrap.addEventListener("mouseenter", this.mouseenterFn);
    this.DOM.imgWrap.addEventListener("mousemove", this.mousemoveFn);
    this.DOM.imgWrap.addEventListener("mouseleave", this.mouseleaveFn);
    window.addEventListener("resize", this.resizeFn);
  }

  tilt(ev) {
    const mousepos = getMousePos(ev);
    const docScrolls = {
      left: document.body.scrollLeft + document.documentElement.scrollLeft,
      top: document.body.scrollTop + document.documentElement.scrollTop,
    };
    const bounds = this.DOM.imgWrap.getBoundingClientRect();
    const relmousepos = {
      x: mousepos.x - bounds.left - docScrolls.left,
      y: mousepos.y - bounds.top - docScrolls.top,
    };
    let t = { x: [-20, 20], y: [-20, 20] };
    let r = { x: [-15, 15], y: [-15, 15] };
    const transforms = {
      translation: {
        x: ((t.x[1] - t.x[0]) / bounds.width) * relmousepos.x + t.x[0],
        y: ((t.y[1] - t.y[0]) / bounds.height) * relmousepos.y + t.y[0],
      },
      rotation: {
        x: ((r.x[1] - r.x[0]) / bounds.height) * relmousepos.y + r.x[0],
        y: ((r.y[1] - r.y[0]) / bounds.width) * relmousepos.x + r.y[0],
      },
    };
    gsap.to(this.DOM.imgWrap, {
      duration: 1.5,
      ease: "power1.out",
      x: transforms.translation.x,
      y: transforms.translation.y,
      rotationX: transforms.rotation.x,
      rotationY: transforms.rotation.y,
    });
    gsap.to(this.DOM.texts.wrap, {
      duration: 1.5,
      ease: "power1.out",
      x: -1 * transforms.translation.x,
      y: -1 * transforms.translation.y,
    });
  }

  position(pos) {
    gsap.set(this.DOM.imgWrap, {
      x: this.transforms[pos].x,
      y: this.transforms[pos].y,
      rotationX: 0,
      rotationY: 0,
      opacity: 1,
      rotationZ: this.transforms[pos].rotation,
    });
  }

  setCurrent(isContentOpen) {
    this.isCurrent = true;
    this.DOM.el.classList.add("slide--current", "slide--visible");
    this.position(isContentOpen ? 5 : 2);
  }

  setLeft(isContentOpen) {
    this.isRight = this.isCurrent = false;
    this.isLeft = true;
    this.DOM.el.classList.add("slide--visible");
    this.position(isContentOpen ? 0 : 1);
  }

  setRight(isContentOpen) {
    this.isLeft = this.isCurrent = false;
    this.isRight = true;
    this.DOM.el.classList.add("slide--visible");
    this.position(isContentOpen ? 4 : 3);
  }

  isPositionedRight() {
    return this.isRight;
  }
  isPositionedLeft() {
    return this.isLeft;
  }
  isPositionedCenter() {
    return this.isCurrent;
  }

  reset() {
    this.isRight = this.isLeft = this.isCurrent = false;
    this.DOM.el.classList = "slide";
  }

  hide() {
    gsap.set(this.DOM.imgWrap, {
      x: 0,
      y: 0,
      rotationX: 0,
      rotationY: 0,
      rotationZ: 0,
      opacity: 0,
    });
  }

  moveToPosition(settings) {
    return new Promise((resolve) => {
      gsap.to(this.DOM.imgWrap, {
        duration: 0.8,
        ease: "power4.inOut",
        delay: settings.delay || 0,
        startAt:
          settings.from !== undefined
            ? {
                x: this.transforms[settings.from + 2].x,
                y: this.transforms[settings.from + 2].y,
                rotationX: 0,
                rotationY: 0,
                rotationZ: this.transforms[settings.from + 2].rotation,
              }
            : {},
        x: this.transforms[settings.position + 2].x,
        y: this.transforms[settings.position + 2].y,
        rotationX: 0,
        rotationY: 0,
        rotationZ: this.transforms[settings.position + 2].rotation,
        onStart:
          settings.from !== undefined
            ? () => gsap.set(this.DOM.imgWrap, { opacity: 1 })
            : null,
        onComplete: resolve,
      });
      if (settings.resetImageScale) {
        gsap.to(this.DOM.img, {
          duration: 0.8,
          ease: "power4.inOut",
          scale: 1,
        });
      }
    });
  }

  hideTexts(animation = false) {
    if (animation) {
      disassembleLetters(this.DOM.titleLetters).then(() =>
        gsap.set(this.DOM.texts.wrap, { opacity: 0 })
      );
      disassembleLetters(this.DOM.sideLetters).then(() =>
        gsap.set(this.DOM.texts.side, { opacity: 0 })
      );
    } else {
      gsap.set(this.DOM.texts.wrap, { opacity: 0 });
      gsap.set(this.DOM.texts.side, { opacity: 0 });
    }
  }

  showTexts(animation = true) {
    gsap.set(this.DOM.texts.wrap, { opacity: 1 });
    gsap.set(this.DOM.texts.side, { opacity: 1 });
    if (animation) {
      randomizeLetters(this.DOM.titleLetters);
      randomizeLetters(this.DOM.sideLetters);
      gsap.to(this.DOM.texts.number, {
        duration: 0.6,
        ease: "elastic.out(1, 0.5)",
        startAt: { x: "-50%", opacity: 0 },
        x: "0%",
        opacity: 1,
      });
    }
  }
}

class Content {
  constructor(el) {
    this.DOM = { el: el };
    this.DOM.image = this.DOM.el.querySelector(".content__item-image");
    this.DOM.text = this.DOM.el.querySelector(".content__item-text");
    this.DOM.number = this.DOM.el.querySelector(".content__number");
    this.DOM.title = this.DOM.el.querySelector(".content__title");
    this.DOM.subtitle = this.DOM.el.querySelector(".content__subtitle");
    this.DOM.info = this.DOM.el.querySelector(".content__info");
    this.DOM.buttons = this.DOM.el.querySelector(".content__buttons");
  }

  show() {
    this.DOM.el.classList.add("content__item--current");
    gsap.to(this.DOM.image, {
      duration: 0.8,
      ease: "power4.out",
      delay: 0.3,
      opacity: 1,
      x: 0,
      startAt: { opacity: 0, x: -50 },
    });
    gsap.to(
      [
        this.DOM.number,
        this.DOM.title,
        this.DOM.subtitle,
        this.DOM.info,
        this.DOM.buttons,
      ],
      {
        duration: 0.8,
        ease: "power4.out",
        delay: 0.5,
        opacity: 1,
        startAt: { y: 40, opacity: 0 },
        y: 0,
        stagger: 0.05,
      }
    );
  }

  hide() {
    this.DOM.el.classList.remove("content__item--current");
    gsap.to(
      [
        this.DOM.image,
        this.DOM.number,
        this.DOM.title,
        this.DOM.subtitle,
        this.DOM.info,
        this.DOM.buttons,
      ].reverse(),
      {
        duration: 0.3,
        ease: "power3.in",
        opacity: 0,
        stagger: 0.01,
      }
    );
  }
}

class Slideshow {
  constructor(el) {
    this.DOM = { el: el };
    this.slides = [];
    Array.from(this.DOM.el.querySelectorAll(".slide")).forEach((slideEl) =>
      this.slides.push(new Slide(slideEl))
    );
    this.slidesTotal = this.slides.length;
    if (this.slidesTotal < 3) return false;
    this.current = 0;
    this.DOM.deco = this.DOM.el.querySelector(".slideshow__deco");

    // 네비게이션 버튼 설정 - slideshow 내부에서 찾기
    this.DOM.navPrev = this.DOM.el.querySelector(".nav--prev");
    this.DOM.navNext = this.DOM.el.querySelector(".nav--next");

    // 콘텐츠 영역 설정
    this.DOM.contentEl = document.querySelector(".content");
    this.DOM.closeCtrl = document.querySelector(".content__close");

    this.contents = [];
    Array.from(document.querySelectorAll(".content > .content__item")).forEach(
      (contentEl) => this.contents.push(new Content(contentEl))
    );
    this.render();
    this.currentSlide.showTexts(false);
    this.initEvents();
  }

  render() {
    this.currentSlide = this.slides[this.current];
    this.nextSlide =
      this.slides[
        this.current + 1 <= this.slidesTotal - 1 ? this.current + 1 : 0
      ];
    this.prevSlide =
      this.slides[
        this.current - 1 >= 0 ? this.current - 1 : this.slidesTotal - 1
      ];
    this.currentSlide.setCurrent();
    this.nextSlide.setRight();
    this.prevSlide.setLeft();
  }

  initEvents() {
    // 슬라이드 클릭 이벤트
    this.clickFn = (slide) => {
      if (slide.isPositionedRight()) this.navigate("next");
      else if (slide.isPositionedLeft()) this.navigate("prev");
      else this.showContent();
    };
    for (let slide of this.slides) {
      slide.DOM.imgWrap.addEventListener("click", () => this.clickFn(slide));
    }

    // 네비게이션 버튼 이벤트 추가
    if (this.DOM.navNext) {
      this.DOM.navNext.addEventListener("click", (e) => {
        e.preventDefault();
        this.navigate("next");
      });
    }

    if (this.DOM.navPrev) {
      this.DOM.navPrev.addEventListener("click", (e) => {
        e.preventDefault();
        this.navigate("prev");
      });
    }

    // 닫기 버튼 이벤트 추가
    if (this.DOM.closeCtrl) {
      this.DOM.closeCtrl.addEventListener("click", (e) => {
        e.preventDefault();
        this.hideContent();
      });
    }

    this.resizeFn = () => {
      this.nextSlide.setRight(this.isContentOpen);
      this.prevSlide.setLeft(this.isContentOpen);
      this.currentSlide.setCurrent(this.isContentOpen);
      if (this.isContentOpen) {
        gsap.set(this.DOM.deco, {
          scaleX: winsize.width / this.DOM.deco.offsetWidth,
          scaleY: winsize.height / this.DOM.deco.offsetHeight,
          x: -20,
          y: 20,
        });
      }
    };
    window.addEventListener("resize", this.resizeFn);
  }

  showContent() {
    if (this.isContentOpen || this.isAnimating) return;
    allowTilt = false;
    this.isContentOpen = true;
    this.DOM.el.classList.add("slideshow--previewopen");
    gsap.to(this.DOM.deco, {
      duration: 0.8,
      ease: "power4.inOut",
      scaleX: winsize.width / this.DOM.deco.offsetWidth,
      scaleY: winsize.height / this.DOM.deco.offsetHeight,
      x: -20,
      y: 20,
    });

    // 닫기 버튼 표시
    gsap.to(this.DOM.closeCtrl, {
      duration: 0.8,
      ease: "power4.out",
      delay: 0.4,
      opacity: 1,
    });

    this.prevSlide.moveToPosition({ position: -2 });
    this.nextSlide.moveToPosition({ position: 2 });
    this.currentSlide.moveToPosition({ position: 3, resetImageScale: true });
    this.contents[this.current].show();
    this.currentSlide.hideTexts(true);
  }

  hideContent() {
    if (!this.isContentOpen || this.isAnimating) return;
    this.DOM.el.classList.remove("slideshow--previewopen");
    this.contents[this.current].hide();

    // 닫기 버튼 숨기기
    gsap.to(this.DOM.closeCtrl, {
      duration: 0.3,
      ease: "power3.in",
      opacity: 0,
    });

    gsap.to(this.DOM.deco, {
      duration: 0.8,
      ease: "power4.inOut",
      scaleX: 1,
      scaleY: 1,
      x: 0,
      y: 0,
    });
    this.prevSlide.moveToPosition({ position: -1 });
    this.nextSlide.moveToPosition({ position: 1 });
    this.currentSlide.moveToPosition({ position: 0 }).then(() => {
      allowTilt = true;
      this.isContentOpen = false;
    });
    this.currentSlide.showTexts();
  }

  bounceDeco(direction, delay) {
    gsap.to(this.DOM.deco, {
      duration: 0.4,
      ease: "power2.in",
      delay: delay + delay * 0.2,
      x: direction === "next" ? -40 : 40,
      y: direction === "next" ? -40 : 40,
      onComplete: () => {
        gsap.to(this.DOM.deco, {
          duration: 0.6,
          ease: "power2.out",
          x: 0,
          y: 0,
        });
      },
    });
  }

  navigate(direction) {
    if (this.isAnimating) return;
    this.isAnimating = true;
    allowTilt = false;
    const upcomingPos =
      direction === "next"
        ? this.current < this.slidesTotal - 2
          ? this.current + 2
          : Math.abs(this.slidesTotal - 2 - this.current)
        : this.current >= 2
        ? this.current - 2
        : Math.abs(this.slidesTotal - 2 + this.current);
    this.upcomingSlide = this.slides[upcomingPos];
    this.current =
      direction === "next"
        ? this.current < this.slidesTotal - 1
          ? this.current + 1
          : 0
        : this.current > 0
        ? this.current - 1
        : this.slidesTotal - 1;
    this.prevSlide
      .moveToPosition({
        position: direction === "next" ? -2 : 0,
        delay: direction === "next" ? 0 : 0.14,
      })
      .then(() => {
        if (direction === "next") this.prevSlide.hide();
      });
    this.currentSlide.moveToPosition({
      position: direction === "next" ? -1 : 1,
      delay: 0.07,
    });
    this.currentSlide.hideTexts();
    this.bounceDeco(direction, 0.07);
    this.nextSlide
      .moveToPosition({
        position: direction === "next" ? 0 : 2,
        delay: direction === "next" ? 0.14 : 0,
      })
      .then(() => {
        if (direction === "prev") this.nextSlide.hide();
      });
    if (direction === "next") this.nextSlide.showTexts();
    else this.prevSlide.showTexts();
    this.upcomingSlide
      .moveToPosition({
        position: direction === "next" ? 1 : -1,
        from: direction === "next" ? 2 : -2,
        delay: 0.21,
      })
      .then(() => {
        [this.nextSlide, this.currentSlide, this.prevSlide].forEach((slide) =>
          slide.reset()
        );
        this.render();
        allowTilt = true;
        this.isAnimating = false;
      });
  }
}

// ========== ILLUSTRATION SCROLL ==========
function initIllustrationScroll() {
  const illSection = document.querySelector(".illustration-section");
  const illTexts = document.querySelectorAll(".ill-text");

  if (!illSection) return;

  // 일러스트 섹션 도달 시 active 클래스 추가 및 텍스트 표시
  ScrollTrigger.create({
    trigger: illSection,
    start: "top 60%",
    end: "bottom 40%",
    onEnter: () => {
      illSection.classList.add("active");
      illTexts.forEach((text) => {
        text.style.opacity = "1";
        text.style.visibility = "visible";
      });
    },
    onLeave: () => {
      illTexts.forEach((text) => {
        text.style.opacity = "0";
        text.style.visibility = "hidden";
      });
      illSection.classList.remove("active");
    },
    onEnterBack: () => {
      illSection.classList.add("active");
      illTexts.forEach((text) => {
        text.style.opacity = "1";
        text.style.visibility = "visible";
      });
    },
    onLeaveBack: () => {
      illTexts.forEach((text) => {
        text.style.opacity = "0";
        text.style.visibility = "hidden";
      });
      illSection.classList.remove("active");
    },
  });

  // 각 이미지에 호버 및 패럴랙스 스크롤 효과 적용
  const images = document.querySelectorAll(".ill-images img");
  images.forEach((img, index) => {
    const speed = parseFloat(img.getAttribute("data-speed")) || 1;

    // 패럴랙스 효과
    gsap.to(img, {
      y: () => {
        const imgHeight = img.offsetHeight;
        return (speed - 1) * imgHeight * 1.5;
      },
      ease: "none",
      scrollTrigger: {
        trigger: img,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    // 호버 애니메이션
    img.addEventListener("mouseenter", () => {
      gsap.to(img, {
        scale: 1.05,
        duration: 0.4,
        ease: "power2.out",
      });
    });

    img.addEventListener("mouseleave", () => {
      gsap.to(img, {
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
      });
    });

    // 스크롤 시 회전 효과
    ScrollTrigger.create({
      trigger: img,
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        const rotation =
          index % 2 === 0 ? self.progress * 5 : self.progress * -5;
        gsap.to(img, {
          rotation: rotation,
          duration: 0.1,
        });
      },
    });
  });
}

// ========== CONTACT ANIMATION ==========
function initContactAnimation() {
  const contactSection = document.getElementById("contact");
  const contactTitle = document.querySelector(".contact-title");
  const contactDesc = document.querySelector(".contact-desc");
  const contactBtn = document.querySelector(".contact-btn");

  if (contactSection) {
    ScrollTrigger.create({
      trigger: contactSection,
      start: "top 80%",
      onEnter: () => {
        if (contactTitle) contactTitle.classList.add("revealed");
        if (contactDesc) contactDesc.classList.add("revealed");
        if (contactBtn) contactBtn.classList.add("revealed");
      },
    });
  }
}

// ========== INITIALIZE ==========
let winsize;
const calcWinsize = () =>
  (winsize = { width: window.innerWidth, height: window.innerHeight });
calcWinsize();
window.addEventListener("resize", calcWinsize);

let allowTilt = true;
let slideshow;

function init() {
  gsap.set(expandingCircle, { scale: 0 });
  gsap.set(typingContainer, { opacity: 0, y: 0 });
  gsap.set(driftContainer, { opacity: 0, y: -100 });

  // 일러스트 텍스트 초기 완전 숨김
  const illTexts = document.querySelectorAll(".ill-text");
  illTexts.forEach((text) => {
    text.style.opacity = "0";
    text.style.visibility = "hidden";
  });

  initDriftEffect();
  initHeroIntro();
  initScrollAnimation();
  initAboutAnimation();

  ScrollTrigger.create({
    trigger: projectsSection,
    start: "top 80%",
    end: "bottom top",
    onEnter: () => {
      projectsSection.classList.add("active");
      // 일러스트 텍스트 강제 숨김
      const illTexts = document.querySelectorAll(".ill-text");
      illTexts.forEach((text) => {
        text.style.opacity = "0";
        text.style.visibility = "hidden";
      });
      if (!slideshow)
        slideshow = new Slideshow(document.querySelector(".slideshow"));
    },
    onLeave: () => {
      // 프로젝트 섹션을 벗어나면 일러스트 텍스트 숨김
      const illTexts = document.querySelectorAll(".ill-text");
      illTexts.forEach((text) => {
        text.style.opacity = "0";
        text.style.visibility = "hidden";
      });
    },
    onEnterBack: () => {
      // 다시 프로젝트 섹션에 들어오면 일러스트 텍스트 숨김
      const illTexts = document.querySelectorAll(".ill-text");
      illTexts.forEach((text) => {
        text.style.opacity = "0";
        text.style.visibility = "hidden";
      });
    },
  });

  initIllustrationScroll();
  initContactAnimation();
}

window.addEventListener("load", init);

let resizeTimeout;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 250);
});
