tsParticles.load("tsparticles", {
  fpsLimit: 60,
  background: { color: "transparent" },
  particles: {
    number: { value: 40, density: { enable: true, area: 800 } },
    color: { value: ["#ff1a75","#ff4d6d","#ff66aa","#fff"] },
    shape: {
      type: ["circle","emoji"],
      options: {
        emoji: [
          {src:"", value:"💖"},
          {src: "images/margarita.png", value: "🌼"}
        ]
      }
    },
    opacity: { value: 0.8, random: true, anim:{ enable:true,speed:1,opacity_min:0.3,sync:false } },
    size: { value:20, random:{enable:true,minimumValue:10} },
    move: { enable:true, speed:2, direction:"top", random:true, straight:false, outModes:"out" }
  },
  interactivity:{
    events:{ onHover:{enable:true,mode:"repulse"}, onClick:{enable:true,mode:"push"}, resize:true },
    modes:{ repulse:{distance:100,duration:0.4}, push:{quantity:4} }
  },
  detectRetina:true
});
