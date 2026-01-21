document.addEventListener("DOMContentLoaded", () => {
  //fonts
  document.fonts.ready.then(() => {
    //icons lucide
    lucide.createIcons();
    //PRELOADER
    //set intitial states
    function runIntroAnimation() {
      gsap.set(".wipe-overlay", { xPercent: -100 });

      var introTl = gsap.timeline();

      introTl
        // TYPEWRITER
        .to("#intro-name", {
          text: "Kaltume Gana.",
          duration: 2,
          ease: "power2.in",
        })

        // SUBTEXT FADE IN
        .to("#intro-title", {
          opacity: 1,
          duration: 0.6,
        })
        // WIPE ANIMATION
        .to(
          ".wipe-overlay",
          {
            xPercent: 0,
            duration: 0.5,
            ease: "power4.inOut",
          },
          "+=0.4",
        )
        // FADE OUT PRELOADER
        .to(".preloader", {
          opacity: 0,
          duration: 0.4,
          pointerEvents: "none",
        })
        // REVEAL MAIN PAGE
        .to(".main", {
          opacity: 1,
          duration: 0.2,
        });
    }
    // Has this user seen the intro before?
    const hasSeenIntro = localStorage.getItem("seenIntro");

    if (!hasSeenIntro) {
      // First visit → play intro
      runIntroAnimation();

      // Save flag so next time it's skipped
      localStorage.setItem("seenIntro", "true");
    } else {
      // Not first visit → skip animation
      document.querySelector(".preloader").style.display = "none";
      document.querySelector(".wipe-overlay").style.display = "none";
      document.querySelector(".main").style.opacity = "1";
    }

    // Hide preloader once all animations complete
    setTimeout(() => {
      document.querySelector(".preloader").style.display = "none";
    }, 4200);

    //lenis scroll
    const lenis = new Lenis({
      duration: 2, // smoothness: lower = snappier, higher = smoother
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // default easing
      smooth: true,
      smoothTouch: 0.2, //or 0.1
    });

    // Connect Lenis & ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Burger menu

    const menuBtn = document.getElementById("menu-btn");
    const menuItems = document.getElementById("menu-items");

    menuBtn.addEventListener("click", () => {
      menuBtn.classList.toggle("active");
      menuItems.classList.toggle("active");
    });

    //HERO

    let subText = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-subtext",
        start: "top 100%",
        ease: "easeIn",
      },
    });

    subText
      .to("#hero-title", {
        text: "Title: Nigerian Ladies, Mosaic, Pakistan",
        opacity: 1,
        duration: 1,
      })
      .to("#hero-desc", { opacity: 1, duration: 0.7 })
      .from("#section-divider", { width: 0, duration: 0.5 })
      .to("#summary", { opacity: 1, duration: 1 });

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
  });
});
