// Animasi dimatikan untuk pengunjung yang memilih "reduce motion" di perangkatnya
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  gsap.registerPlugin(ScrollTrigger);

  const wadah = document.querySelector("[data-parallax-layers]");

  // Makin besar yPercent, makin lambat layer itu terlihat bergerak (terasa lebih jauh)
  const layers = [
    { layer: "1", yPercent: 70 }, // langit
    { layer: "2", yPercent: 55 }, // gunung
    { layer: "3", yPercent: 40 }, // teks nama
    { layer: "4", yPercent: 10 }, // foto + tanah
  ];

  const timeline = gsap.timeline({
    scrollTrigger: { trigger: wadah, start: "0% 0%", end: "100% 0%", scrub: 0 },
  });

  layers.forEach(({ layer, yPercent }) => {
    timeline.to(
      wadah.querySelector(`[data-parallax-layer="${layer}"]`),
      { yPercent, ease: "none" },
      0,
    );
  });

  // Scroll halus
  const lenis = new Lenis();
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Link menu (#tentang, #proyek, #kontak)
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const hash = link.getAttribute("href");
      lenis.scrollTo(hash, { offset: -64 });
      history.pushState(null, "", hash);
    });
  });
}
