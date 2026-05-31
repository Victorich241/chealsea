// ============================
// BEGIN JOURNEY BUTTON
// ============================

const beginBtn = document.getElementById("beginBtn");
const introSection = document.getElementById("introSection");

beginBtn.addEventListener("click", () => {

    introSection.style.display = "block";

    introSection.scrollIntoView({
        behavior: "smooth"
    });

    startTypewriter();

});

// ============================
// TYPEWRITER MESSAGE
// ============================

const message = `
Chelsea,

Since the day I got to know you, I have always known there was something truly special about you.

Not because of what you have.
Not because of what you do.

But because of who you are.

You are kind in a way that is rare.
You care for people deeply.
You show up for others even when they would not do the same for you.

You have one of those hearts that keeps giving,
keeps loving,
keeps supporting,
even when life becomes difficult.

The world needs more people like you.

Never forget how valuable you are.
Never forget how beautiful your soul is.

You are a rare gem.
You are a shining star.
You are a pearl hidden deep within the ocean.

And anyone fortunate enough to know you
is lucky to have crossed paths with someone like you.

This journey was created because people like you deserve to be celebrated.

❤️
`;

let index = 0;
let started = false;

function startTypewriter() {

    if(started) return;

    started = true;

    const typewriter = document.getElementById("typewriter");

    function type() {

        if(index < message.length){

            typewriter.innerHTML += message.charAt(index);

            index++;

            setTimeout(type, 40);

        }

    }

    type();

}

// ============================
// SHOW SECTIONS
// ============================

function showReasons(){

    document.getElementById("reasonsSection")
        .style.display = "block";

    document.getElementById("reasonsSection")
        .scrollIntoView({
            behavior:"smooth"
        });

}

function showGallery(){

    document.getElementById("gallerySection")
        .style.display = "block";

    document.getElementById("gallerySection")
        .scrollIntoView({
            behavior:"smooth"
        });

}

function showLetter(){

    document.getElementById("letterSection")
        .style.display = "block";

    document.getElementById("letterSection")
        .scrollIntoView({
            behavior:"smooth"
        });

}

// ============================
// HEART EXPLOSION
// ============================

function heartExplosion(){

    for(let i=0;i<150;i++){

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML = "❤️";

        heart.style.left =
            Math.random()*100 + "vw";

        heart.style.top =
            Math.random()*100 + "px";

        heart.style.fontSize =
            (20 + Math.random()*30) + "px";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },4000);

    }

}

// ============================
// STARRY SKY
// ============================

function starSky(){

    for(let i=0;i<200;i++){

        const star = document.createElement("div");

        star.classList.add("star");

        star.innerHTML = "✨";

        star.style.left =
            Math.random()*100 + "vw";

        star.style.top =
            Math.random()*100 + "vh";

        document.body.appendChild(star);

        setTimeout(()=>{
            star.remove();
        },8000);

    }

}

// ============================
// HIDDEN PEARL
// ============================

const pearl =
    document.getElementById("pearl");

const pearlMessage =
    document.getElementById("pearlMessage");

pearl.addEventListener("click", () => {

    pearlMessage.style.display = "block";

});

function closePearl(){

    pearlMessage.style.display = "none";

}

// ============================
// MUSIC BUTTON
// ============================

const musicBtn =
    document.getElementById("musicBtn");

const bgMusic =
    document.getElementById("bgMusic");

let playing = false;

musicBtn.addEventListener("click", () => {

    if(!playing){

        bgMusic.play();

        musicBtn.innerHTML = "⏸️";

        playing = true;

    }else{

        bgMusic.pause();

        musicBtn.innerHTML = "🎵";

        playing = false;

    }

});

// ============================
// SPARKLES
// ============================

function createSparkle(){

    const sparkle =
        document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.innerHTML = "✨";

    sparkle.style.left =
        Math.random()*100 + "vw";

    sparkle.style.top =
        Math.random()*100 + "vh";

    document.body.appendChild(sparkle);

    setTimeout(()=>{
        sparkle.remove();
    },5000);

}

setInterval(createSparkle, 300);

// ============================
// PHOTO CLICK EFFECT
// ============================

const photos =
    document.querySelectorAll(".gallery img");

photos.forEach(photo => {

    photo.addEventListener("click", () => {

        photo.style.transform =
            "scale(1.2)";

        setTimeout(() => {

            photo.style.transform =
                "scale(1)";

        },1000);

    });

});

// ============================
// MAGICAL WELCOME
// ============================

window.addEventListener("load", () => {

    setTimeout(() => {

        alert(
        "✨ Welcome Chelsea ✨\n\nA magical journey has been prepared just for you ❤️"
        );

    },1200);

});

// ============================
// FLOATING COMPLIMENTS
// ============================

const compliments = [

"Your kindness changes lives ❤️",
"You deserve the love you give 💖",
"You are truly rare 💎",
"Your smile brightens the world 🌹",
"You are appreciated 👑",
"You make people feel valued 🌟",
"You have a beautiful heart ❤️",
"You are stronger than you know 🦋"

];

function floatingCompliment(){

    const text =
        document.createElement("div");

    text.innerHTML =
        compliments[
            Math.floor(
                Math.random() *
                compliments.length
            )
        ];

    text.style.position = "fixed";
    text.style.left =
        Math.random()*80 + "vw";

    text.style.bottom = "0";

    text.style.color = "white";
    text.style.fontSize = "18px";
    text.style.zIndex = "999";

    text.style.transition =
        "all 8s linear";

    document.body.appendChild(text);

    setTimeout(() => {

        text.style.transform =
            "translateY(-700px)";

        text.style.opacity = "0";

    },100);

    setTimeout(() => {

        text.remove();

    },8000);

}

setInterval(floatingCompliment, 6000);

// ============================
// FINAL MAGIC EFFECT
// ============================

function grandFinale(){

    heartExplosion();

    setTimeout(()=>{
        starSky();
    },1000);

}

setTimeout(grandFinale, 30000);