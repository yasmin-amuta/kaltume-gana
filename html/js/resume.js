document.addEventListener("DOMContentLoaded", () => {
  //fonts preloader before split
  document.fonts.ready.then(() => {
    //lenis scroll
    const lenis = new Lenis({
      duration: 1.2, // smoothness: lower = snappier, higher = smoother
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // default easing
      smooth: true,
      smoothTouch: 0.1, //or 0.1
    });

    // Connect Lenis & ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    //cursor
    const cursor = document.querySelector(".custom-cursor");

    document.addEventListener("mousemove", (e) => {
      cursor.style.top = `${e.clientY}px`;
      cursor.style.left = `${e.clientX}px`;
    });

    // Add hover effect on cursor when hovering over elements with class 'hover-target'
    document.querySelectorAll(".hover-target").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursor.classList.add("hover");
      });
      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("hover");
      });
    });
    // GSAP

    //header
    gsap.from(".title", {
      x: -50,
      opacity: 0,
      duration: 1,
      ease: "power1.out",
    });

    let blockQuote = gsap.timeline({
      scrollTrigger: {
        trigger: "#block-quote",
        start: "top 90%",
        ease: "easeIn",
      },
    });

    blockQuote
      .to("#block-quote", {
        text: "It is difficult for me to speak about my paintings because the act of putting together words only explains and cannot make real the experience",
        opacity: 1,
        duration: 2.5,
        ease: "easeOut",
      })
      .from("#section-divider", { width: 0, duration: 0.5 });

    // 1. Animate each SECTION HEAD
    document.querySelectorAll("[data-section]").forEach((section) => {
      const head = section.querySelector("[data-head]");

      // Timeline for the heading
      gsap.from(head, {
        x: -30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: head,
          start: "top 70%",
        },
      });
    });

    // ----------------------
    // IMAGE WIPE-LEFT OBSERVER
    // ----------------------
    const heroImage = document.querySelector(".resume-img");

    const imageWipeObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            heroImage.classList.add("revealed");
            obs.unobserve(heroImage);
          }
        });
      },
      { threshold: 0.5 },
    );

    imageWipeObserver.observe(heroImage);
  });
});
