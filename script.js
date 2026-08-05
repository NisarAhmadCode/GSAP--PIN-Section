gsap.to(".page2 h1", {
  transform: "translate(-190%)",
  scrollTrigger: {
    trigger: ".page2",
    start: "top 0%",
    end: "top -200%",
    scrub: 2,
    pin: true,
  },
});
