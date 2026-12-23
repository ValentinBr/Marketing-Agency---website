const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function rotator() {
  const box = document.querySelector("[data-rotator]");
  const pause = document.querySelector("[data-rotator-pause]");
  if (!box || !pause) return;
  const phrases = ["Your Brand", "Verve Group", "Zalando", "Precis Digital", "AMNET"];
  const mark = () => box.classList.toggle("is-you", index === 0);
  let index = 0;
  let timer;
  let paused = still();

  const fit = () => {
    box.style.fontSize = "";
    const room = box.clientWidth;
    if (box.scrollWidth > room) {
      box.style.fontSize = `${(parseFloat(getComputedStyle(box).fontSize) * room) / box.scrollWidth * 0.98}px`;
    }
  };
  const letters = (text, state) => {
    const word = document.createElement("b");
    word.append(...[...text].map((character, i) => {
      const letter = document.createElement("i");
      letter.textContent = character;
      letter.style.transitionDelay = `${i * 18}ms`;
      if (state) letter.className = state;
      return letter;
    }));
    return word;
  };
  const next = () => {
    box.querySelectorAll("i").forEach((letter) => letter.classList.add("out"));
    timer = setTimeout(() => {
      index = (index + 1) % phrases.length;
      mark();
      box.replaceChildren(letters(phrases[index], "in"));
      fit();
      void box.offsetWidth;
      box.querySelectorAll("i").forEach((letter) => letter.classList.remove("in"));
      if (!paused) timer = setTimeout(next, index === 0 ? 3600 : 2200);
    }, 750);
  };
  const sync = () => {
    pause.textContent = paused ? "Play" : "Pause";
  };
  pause.addEventListener("click", () => {
    paused = !paused;
    clearTimeout(timer);
    box.querySelectorAll("i").forEach((letter) => letter.classList.remove("out"));
    if (!paused) next();
    sync();
  });
  box.replaceChildren(letters(phrases[0]));
  fit();
  document.fonts?.ready.then(fit);
  window.addEventListener("resize", fit);
  sync();
  if (!paused) timer = setTimeout(next, 3200);
}

function film() {
  const root = document.querySelector("[data-film]");
  if (!root) return;
  const canvas = root.querySelector("canvas");
  const context = canvas.getContext("2d");
  const scenes = [...root.querySelectorAll(".scene")];
  // service pages show one shape; the home page morphs while scrolling
  const fixed = Number(root.dataset.shape || 0);
  const rail = root.querySelector(".film-rail");
  const dots = root.querySelector(".dot-link");
  const targets = scenes.map((scene) => {
    const link = scene.querySelector(".scene-link");
    return link ? link.getAttribute("href") : "#services";
  });
  let chapter = -1;
  let hovering = false;
  const small = window.innerWidth < 760;
  const count = small ? 800 : 1700;
  let width = 0;
  let height = 0;
  let position = 0;
  let active = true;
  const pointer = { x: -999, y: -999 };
  let burst = { x: 0, y: 0, at: -9999 };

  const seeds = Array.from({ length: count }, (_, i) => ({
    a: Math.random(), b: Math.random(), c: Math.random(), u: (i + 0.5) / count,
    x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, vx: 0, vy: 0,
  }));

  // Each shape returns a point in a -1..1 box; the story goes globe, noise, white-label, trading, audits, planning, training.
  const shapes = [
    (p, i, t) => {
      const y = 1 - 2 * p.u;
      const radius = Math.sqrt(1 - y * y);
      const angle = i * 2.39996 + t * 0.18;
      const depth = Math.sin(angle) * radius;
      return [Math.cos(angle) * radius * 0.95, y * 0.95 + depth * 0.12, 0.35 + (depth + 1) * 0.4];
    },
    (p, i, t) => [(p.a * 2 - 1) * 1.25 + Math.sin(t * (0.6 + p.c) + i) * 0.09, (p.b * 2 - 1) * 1.15 + Math.cos(t * (0.5 + p.a) + i) * 0.09, 0.25 + p.c * 0.6],
    (p, i, t) => {
      if (i % 3 === 0) return [(p.a - 0.5) * 1.05 + 0.08, (p.b < 0.5 ? -0.14 : 0.14) + (p.c - 0.5) * 0.1, 1];
      const along = (p.a + t * 0.025) % 1;
      const side = i % 4;
      const x = side < 2 ? along * 2 - 1 : side === 2 ? -1 : 1;
      const y = side >= 2 ? along * 2 - 1 : side === 0 ? -1 : 1;
      return [x * 0.82 + 0.08, y * 0.55, 0.8];
    },
    (p, i, t) => {
      const lane = i % 7;
      const x = (((p.a + t * (0.05 + lane * 0.012)) % 1) * 2 - 1) * 1.15;
      const spread = 0.12 + 0.88 * Math.abs(x) ** 1.6 * (x < 0 ? 1 : 0.25);
      return [x, ((lane - 3) / 3.2) * spread + (p.b - 0.5) * 0.03, x > 0 ? 1 : 0.45];
    },
    (p, i, t) => {
      const bar = i % 6;
      const top = 0.3 + bar * 0.27 + Math.sin(t * 1.4 + bar) * 0.04;
      return [-0.95 + bar * 0.34 + p.a * 0.22, 0.85 - p.b * top, 0.3 + p.b * 0.7];
    },
    (p, i, t) => {
      const ring = i % 4;
      const radius = 0.14 + ring * 0.29;
      const angle = p.a * Math.PI * 2 + t * (ring % 2 ? 0.22 : -0.16);
      return [Math.cos(angle) * radius, Math.sin(angle) * radius, 1 - ring * 0.16];
    },
    (p, i, t) => {
      const person = i % 3;
      const centreX = (person - 1) * 0.72;
      const angle = p.a * Math.PI * 2 + t * 0.2;
      if (i % 2) return [centreX + Math.cos(angle) * 0.2, -0.3 + Math.sin(angle) * 0.2, 0.95];
      return [centreX + Math.cos(Math.PI + p.a * Math.PI) * 0.3, 0.5 + Math.sin(Math.PI + p.a * Math.PI) * 0.45 + (p.b - 0.5) * 0.04, 0.7];
    },
  ];

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const measure = () => {
    if (fixed) {
      position = fixed;
      return;
    }
    const middle = window.innerHeight / 2;
    const centres = scenes.map((scene) => {
      const box = scene.getBoundingClientRect();
      return box.top + box.height / 2;
    });
    let i = 0;
    while (i < centres.length - 1 && centres[i + 1] < middle) i += 1;
    position = i === centres.length - 1 ? i : i + clamp((middle - centres[i]) / (centres[i + 1] - centres[i]));
    [...rail.children].forEach((button, n) => button.setAttribute("aria-current", String(n === Math.round(position))));
  };

  const draw = (now) => {
    const calm = still();
    const t = calm ? 0 : now / 1000;
    const narrow = width < 760;
    const hero = 1 - clamp(position);
    const size = fixed
      ? Math.min(width * (narrow ? 0.3 : 0.16), height * (narrow ? 0.12 : 0.3))
      : narrow ? Math.min(width * 0.34, height * (0.2 - 0.09 * hero)) : Math.min(width * (0.21 - 0.03 * hero), height * 0.36);
    const cx = fixed && !narrow ? width * 0.79 : narrow ? width * (0.5 + 0.28 * hero) : width * (0.73 + 0.06 * hero);
    const cy = fixed && narrow ? size + 24 : narrow ? height * (0.24 - 0.12 * hero) : height * 0.48;
    const from = Math.floor(position);
    const to = Math.min(from + 1, shapes.length - 1);
    const mix = position - from;
    const age = now - burst.at;

    context.clearRect(0, 0, width, height);
    if (dots) Object.assign(dots.style, { left: `${cx - size}px`, top: `${cy - size}px`, width: `${size * 2}px`, height: `${size * 2}px` });
    const current = Math.round(position);
    if (dots && current !== chapter) {
      chapter = current;
      dots.href = targets[current];
      }
    seeds.forEach((p, i) => {
      const local = calm ? Math.round(mix) : clamp(mix * 1.5 - p.c * 0.5);
      const eased = local * local * (3 - 2 * local);
      const one = shapes[from](p, i, t);
      const two = shapes[to](p, i, t);
      const targetX = cx + (one[0] + (two[0] - one[0]) * eased) * size;
      const targetY = cy + (one[1] + (two[1] - one[1]) * eased) * size;
      const light = one[2] + (two[2] - one[2]) * eased;

      if (calm) {
        p.x = targetX;
        p.y = targetY;
      } else {
        p.vx = (p.vx + (targetX - p.x) * 0.018) * 0.84;
        p.vy = (p.vy + (targetY - p.y) * 0.018) * 0.84;
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const near = dx * dx + dy * dy;
        if (near < 12000 && near > 1) {
          const push = (1 - near / 12000) * (hovering ? 0.7 : 2.6);
          p.vx += (dx / Math.sqrt(near)) * push;
          p.vy += (dy / Math.sqrt(near)) * push;
        }
        if (age < 120) {
          const bx = p.x - burst.x;
          const by = p.y - burst.y;
          const distance = Math.hypot(bx, by) + 1;
          if (distance < 260) {
            p.vx += (bx / distance) * (1 - distance / 260) * 7;
            p.vy += (by / distance) * (1 - distance / 260) * 7;
          }
        }
        p.x += p.vx;
        p.y += p.vy;
      }
      context.globalAlpha = clamp(light) * (narrow ? 0.75 : 0.95);
      context.fillStyle = i % 9 === 0 ? "#f5f4ef" : "#d2f36b";
      const dot = 1.1 + p.c * 1.7 + (hovering ? 0.9 : 0);
      context.fillRect(p.x, p.y, dot, dot);
    });
    context.globalAlpha = 1;
  };

  const loop = (now) => {
    if (active) draw(now);
    requestAnimationFrame(loop);
  };

  if (rail) scenes.forEach((scene, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Go to part ${i + 1} of ${scenes.length}`);
    button.addEventListener("click", () => scene.scrollIntoView({ block: "center", behavior: still() ? "auto" : "smooth" }));
    rail.append(button);
  });
  const local = (event) => {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  root.addEventListener("pointermove", (event) => Object.assign(pointer, local(event)));
  dots?.addEventListener("pointerenter", () => (hovering = true));
  dots?.addEventListener("pointerleave", () => (hovering = false));
  root.addEventListener("pointerleave", () => Object.assign(pointer, { x: -999, y: -999 }));
  root.addEventListener("pointerdown", (event) => {
    burst = { ...local(event), at: performance.now() };
  });
  root.addEventListener("pointerup", (event) => {
    if (event.pointerType !== "mouse") Object.assign(pointer, { x: -999, y: -999 });
  });
  new IntersectionObserver(([entry]) => (active = entry.isIntersecting)).observe(root);
  window.addEventListener("scroll", measure, { passive: true });
  window.addEventListener("resize", () => { resize(); measure(); });
  resize();
  measure();
  requestAnimationFrame(loop);
}

function sections() {
  const calm = still();
  const numbers = document.querySelectorAll(".experience-strip strong");
  if (numbers.length && !calm && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
      const match = target.textContent.match(/^(\d+)(\+?)$/);
      if (!isIntersecting || !match) return;
      observer.unobserve(target);
      const start = performance.now();
      const step = (now) => {
        const done = clamp((now - start) / 1600);
        target.textContent = `${Math.round(Number(match[1]) * (1 - (1 - done) ** 3))}${match[2]}`;
        if (done < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    numbers.forEach((number) => observer.observe(number));
  }

  const ribbon = document.querySelector(".ribbon div");
  const steps = document.querySelector(".approach-steps, .service-detail-process");
  const onScroll = () => {
    if (ribbon && !calm) ribbon.style.transform = `translateX(${-clamp((window.innerHeight - ribbon.parentElement.getBoundingClientRect().top) / (window.innerHeight * 1.6)) * 45}%)`;
    if (steps && !calm) {
      const box = steps.getBoundingClientRect();
      const drawn = clamp((window.innerHeight * 0.75 - box.top) / box.height);
      steps.style.setProperty("--draw", drawn);
      [...steps.children].forEach((step, i) => step.classList.toggle("is-waiting", drawn < i / steps.children.length + 0.08));
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (calm || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll(".primary-service, .service-detail-item").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
      card.style.setProperty("--ry", `${(x - 0.5) * 7}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });
  });
  const magnet = document.querySelector(".contact-button");
  magnet?.parentElement.addEventListener("pointermove", (event) => {
    const box = magnet.getBoundingClientRect();
    const dx = event.clientX - (box.left + box.width / 2);
    const dy = event.clientY - (box.top + box.height / 2);
    const near = Math.hypot(dx, dy) < 220;
    magnet.style.setProperty("--tx", near ? `${dx * 0.18}px` : "0px");
    magnet.style.setProperty("--ty", near ? `${dy * 0.18}px` : "0px");
  });
}

export const motion = {
  id: "motion",
  initialize() {
    document.querySelectorAll(".primary-service, .service-detail-item").forEach((card) => card.classList.add("fx-card"));
    rotator();
    film();
    sections();
  },
};
