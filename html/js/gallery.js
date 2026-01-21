document.addEventListener("DOMContentLoaded", () => {
  //font
  document.fonts.ready.then(() => {
    //icons lucide
    lucide.createIcons();
    //lenis scroll
    const lenis = new Lenis({
      duration: 1.5, // smoothness: lower = snappier, higher = smoother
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

    //Mobile Menu
    const menuBtn = document.getElementById("menu-btn");
    const menuItems = document.getElementById("menu-items");

    menuBtn.addEventListener("click", () => {
      menuBtn.classList.toggle("active");
      menuItems.classList.toggle("active");
    });
  });

  //sidebar
  gsap.from(".side-nav li", {
    x: -50,
    opacity: 0,
    duration: 0.7,
    stagger: 0.3,
  });
  gsap.from(".title", { x: -50, opacity: 0, duration: 1, ease: "power1.out" });

  // 1. Animate each SECTION HEAD
  document.querySelectorAll("[data-section]").forEach((section) => {
    const head = section.querySelector("[data-head]");
    const subtexts = section.querySelectorAll(
      ".card-subtext, .card-subtext-mur"
    );

    // FIX: Ensure all subtexts start hidden
    gsap.set(subtexts, { opacity: 0, x: -30 });

    const gallerySection = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 90%",
      },
    });

    // Timeline for the heading
    gallerySection
      .from(head, {
        x: -30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      })

      // Timeline for subtitles under each image
      // Subtexts animation
      .to(
        subtexts,
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.3,
          ease: "power3.out",
        },
        "-=0.5"
      );
  });

  //cursor movement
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
