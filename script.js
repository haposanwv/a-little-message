/* ===========================================
   FOR MY BUTTERFLY
   Part 3.1
=========================================== */

const intro = document.getElementById("intro");
const introText = document.getElementById("introText");

const envelopeScene = document.getElementById("envelopeScene");

const envelope = document.getElementById("envelope");

const dropLove = document.getElementById("dropLove");

const heart = document.getElementById("heart");

const glow = document.querySelector(".glow");

const letterPage = document.getElementById("letterPage");

const paper = document.querySelector(".paper");



/* ===========================================
   INTRO TEXT
=========================================== */

const introMessages = [

    "hello.",

    "i just want to say thank you.",

    "just that.",

    "...or maybe.",

    "i have one last thing for u."

];



let currentMessage = 0;



function showIntro(){



    introText.style.opacity = 0;



    setTimeout(()=>{

        introText.innerHTML = introMessages[currentMessage];



        introText.style.opacity = 1;



        currentMessage++;



        if(currentMessage < introMessages.length){

            setTimeout(showIntro,2200);

        }

        else{

            setTimeout(finishIntro,2300);

        }



    },700);



}



showIntro();



/* ===========================================
   CHANGE SCENE
=========================================== */

function finishIntro(){



    intro.style.opacity = 0;



    setTimeout(()=>{

        intro.style.display = "none";



        envelopeScene.classList.remove("hidden");



        envelopeScene.style.opacity = 0;



        setTimeout(()=>{

            envelopeScene.style.opacity = 1;

        },80);



    },900);



}

/* ===========================================
   DROP A LOVE
=========================================== */

dropLove.addEventListener("click", startLetter);

let animationFrame;
let heartY = -120;
let heartX = window.innerWidth / 2;
let angle = 0;

function startLetter(){

    dropLove.disabled = true;

    dropLove.innerHTML = "thank u 🤍";

    heart.style.display = "block";

    heart.style.opacity = "1";

    heart.style.top = "-120px";

    heart.style.left = heartX + "px";

    setTimeout(()=>{

        animateHeart();

    },500);

}



/* ===========================================
   HEART FALL
=========================================== */

function animateHeart(){

    heartY += 4;

    angle += 0.05;

    heartX += Math.sin(angle) * 1.5;

    heart.style.top = heartY + "px";

    heart.style.left = heartX + "px";

    heart.style.transform = `translateX(-50%) rotate(${Math.sin(angle)*15}deg)`;



    const targetY = window.innerHeight / 2 - 40;



    if(heartY < targetY){

        animationFrame = requestAnimationFrame(animateHeart);

    }

    else{

        cancelAnimationFrame(animationFrame);

        heartHitEnvelope();

    }

}



/* ===========================================
   HEART HIT
=========================================== */

function heartHitEnvelope(){

    glow.classList.add("active");



    envelope.classList.add("shake");



    setTimeout(()=>{

        envelope.classList.remove("shake");

    },700);



    setTimeout(()=>{

        openEnvelope();

    },900);

}
