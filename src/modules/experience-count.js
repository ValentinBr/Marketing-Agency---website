export const experienceCount = {
  id: "experience-count",
  initialize() {
    const strip = document.querySelector(".experience-strip");
    if (!strip) {
      return;
    }

    const counters = [...strip.querySelectorAll("[data-count-up]")].map((element) => ({
      element,
      value: Number(element.dataset.countUp),
      suffix: element.dataset.countSuffix || "",
    })).filter((counter) => Number.isFinite(counter.value));

    if (counters.length === 0) {
      return;
    }

    const motionPreference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let observer;
    let animationFrame;
    let started = false;

    const showFinalValues = () => {
      started = true;
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
      observer?.disconnect();
      counters.forEach(({ element, value, suffix }) => {
        element.textContent = `${value}${suffix}`;
      });
    };

    if (motionPreference?.matches) {
      showFinalValues();
      return;
    }

    if (!("IntersectionObserver" in window) || !("requestAnimationFrame" in window)) {
      return;
    }

    counters.forEach(({ element, suffix }) => {
      element.textContent = `0${suffix}`;
    });

    const startCountUp = () => {
      if (started) {
        return;
      }
      started = true;
      observer.disconnect();
      const startTime = performance.now();

      const update = (now) => {
        if (motionPreference?.matches) {
          showFinalValues();
          return;
        }

        const progress = Math.min((now - startTime) / 1000, 1);
        const easedProgress = 1 - (1 - progress) ** 3;
        counters.forEach(({ element, value, suffix }) => {
          element.textContent = `${Math.round(value * easedProgress)}${suffix}`;
        });

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(update);
        } else {
          showFinalValues();
        }
      };

      animationFrame = window.requestAnimationFrame(update);
    };

    observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        startCountUp();
      }
    }, { threshold: 0.2 });
    observer.observe(strip);

    motionPreference?.addEventListener?.("change", (event) => {
      if (event.matches) {
        showFinalValues();
      }
    });
  },
};
