document.addEventListener("DOMContentLoaded", () => {
  //Fonts Preloader before split
  document.fonts.ready.then(() => {
    // Cursor movement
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

    //GSAP

    //Heading section
    const header = gsap.timeline();

    header
      .from("#page-title", {
        x: -50,
        opacity: 0,
        duration: 1.5,
        ease: "easeIn",
      })
      .to("#page-desc", {
        text: "Herwa Heart of Art Initiative. NGO for Art therapy",
        duration: 2,
        ease: "easeIn",
      })
      .from("#section-divider", { width: 0, duration: 1 }, "<");

    // LENIS SETUP
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
      smoothTouch: 0.1,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Sync ScrollTrigger with Lenis
    lenis.on("scroll", ScrollTrigger.update);

    //Image lag effect
    gsap.utils.toArray("[data-lag]").forEach((el) => {
      const lag = parseFloat(el.getAttribute("data-lag")) || 0.15;

      gsap.fromTo(
        el,
        { yPercent: -15 }, // starting offset (adjust for more/less movement)
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: lag,
          },
        }
      );
    });
  });
});
