// =========================
// script.js
// =========================

// particles

const particles =
document.querySelector(".particles");

for(let i=0;i<90;i++){

  const p =
  document.createElement("div");

  p.classList.add("particle");

  p.style.left =
  Math.random()*100 + "vw";

  p.style.animationDuration =
  5 + Math.random()*10 + "s";

  particles.appendChild(p);
}

// intro animations

gsap.from(".title",{

  y:-80,
  opacity:0,
  duration:1.8,
  ease:"power4.out"
});

gsap.from(".glass-card",{

  opacity:0,
  scale:.8,
  duration:1.5,
  delay:.4
});

gsap.from(".sheep-container",{

  opacity:0,
  y:80,
  duration:1.5,
  delay:.8
});

// eyes follow mouse

document.addEventListener("mousemove",(e)=>{

  const pupils =
  document.querySelectorAll(".pupil");

  pupils.forEach(pupil=>{

    const x =
    (e.clientX/window.innerWidth-.5)*8;

    const y =
    (e.clientY/window.innerHeight-.5)*8;

    pupil.style.transform =
    `translate(${x}px,${y}px)`;
  });
});

// sheep interaction

const sheep =
document.getElementById("sheep");

sheep.addEventListener("click",()=>{

  gsap.fromTo(
    sheep,
    {rotation:-10},
    {
      rotation:10,
      duration:.1,
      repeat:5,
      yoyo:true
    }
  );

  createSparkles();
});

// sparkles

function createSparkles(){

  for(let i=0;i<20;i++){

    const spark =
    document.createElement("div");

    spark.classList.add("sparkle");

    spark.innerHTML =
    ["✨","⭐","🌙"]
    [Math.floor(Math.random()*3)];

    spark.style.left =
    sheep.getBoundingClientRect().left +
    Math.random()*200 + "px";

    spark.style.top =
    sheep.getBoundingClientRect().top +
    Math.random()*200 + "px";

    spark.style.fontSize =
    12 + Math.random()*20 + "px";

    document.body.appendChild(spark);

    setTimeout(()=>{
      spark.remove();
    },1000);
  }
}

// popup

const celebrateBtn =
document.getElementById("celebrateBtn");

const popup =
document.getElementById("popup");

const typingText =
document.getElementById("typingText");

const closeBtn =
document.getElementById("closeBtn");

celebrateBtn.addEventListener("click",()=>{

  popup.style.display = "flex";

  gsap.fromTo(".popup-card",
  {
    opacity:0,
    scale:.7,
    y:50
  },
  {
    opacity:1,
    scale:1,
    y:0,
    duration:1.2,
    ease:"elastic.out(1,0.6)"
  });

  typeText();
});

// typing animation

function typeText(){

  const text =
`كل سنة وانتوا طيبين ❤️
لكل صحابي وحبايبي
وعيد سعيد عليكم يا أجمل ناس ✨`;

  typingText.innerHTML = "";

  let i = 0;

  const interval =
  setInterval(()=>{

    typingText.innerHTML +=
    text.charAt(i);

    i++;

    if(i >= text.length){

      clearInterval(interval);
    }

  },60);
}

// close popup

closeBtn.addEventListener("click",()=>{

  popup.style.display = "none";
});