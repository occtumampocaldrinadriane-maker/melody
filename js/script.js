const enterButton = document.getElementById("enterButton");

const welcomeScreen = document.getElementById("welcomeScreen");
const gardenScreen = document.getElementById("gardenScreen");

enterButton.addEventListener("click", function () {

    welcomeScreen.style.display = "none";

    gardenScreen.classList.add("active");

});


// =================================
// APING SAHUR STYLE NAVBAR CONTROLS
// =================================

const dayButton = document.getElementById("day-button");
const nightButton = document.getElementById("night-button");
const sunsetButton = document.getElementById("sunset-button");
const homeButton = document.getElementById("home-button");

const backgroundMusic = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("garden-music-button");


// DAY MODE

dayButton.addEventListener("click", function () {

    document.body.classList.remove("dark-mode");
    document.body.classList.remove("sunset-mode");
    document.body.classList.remove("rainy-mode");

    document.getElementById("rainContainer").innerHTML = "";

});


// NIGHT MODE

nightButton.addEventListener("click", function () {

    document.body.classList.remove("sunset-mode");
    document.body.classList.remove("rainy-mode");

    document.body.classList.add("dark-mode");

    document.getElementById("rainContainer").innerHTML = "";

});


// SUNSET MODE

sunsetButton.addEventListener("click", function () {

    document.body.classList.remove("dark-mode");
    document.body.classList.remove("rainy-mode");

    document.body.classList.add("sunset-mode");

    document.getElementById("rainContainer").innerHTML = "";

});


// HOME BUTTON

homeButton.addEventListener("click", function () {

    gardenScreen.classList.remove("active");

    welcomeScreen.style.display = "flex";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// BACKGROUND MUSIC

musicButton.addEventListener("click", async function () {

    if (backgroundMusic.paused) {

        try {

            await backgroundMusic.play();

            musicButton.textContent = "⏸ Pause";

        } catch (error) {

            console.log("Music could not be played:", error);

            musicButton.textContent = "♫ Try Again";

        }

    } else {

        backgroundMusic.pause();

        musicButton.textContent = "♫ Music";

    }

});


// =================================
// INTERACTIVE FLOWERS
// =================================

const flowers = document.querySelectorAll(".flower");

const messageCard = document.getElementById("messageCard");

const flowerMessage = document.getElementById("flowerMessage");

const closeMessage = document.getElementById("closeMessage");


// Open flower message

flowers.forEach(function (flower) {

    flower.addEventListener("click", function () {

        const message = flower.dataset.message;

        flowerMessage.textContent = message;

        messageCard.classList.add("show");

    });

});


// Close flower message

closeMessage.addEventListener("click", function () {

    messageCard.classList.remove("show");

});


// =================================
// MELODY'S LITTLE GARDEN CAT
// =================================

const gardenCat = document.getElementById("gardenCat");
const catEmoji = document.getElementById("catEmoji");
const catMessage = document.getElementById("catMessage");
const catMessageText = document.getElementById("catMessageText");

const catMessages = [

    "Meow! Hello there! 🐾",

    "Psst... you're doing a great job today!",

    "This little garden is happier with you in it. 🌷",

    "Sending you a tiny purr of happiness! 🐈",

];

let catMessageIndex = 0;

gardenCat.addEventListener("click", function () {

    catMessageText.textContent = catMessages[catMessageIndex];

    catMessage.classList.add("show");

    catEmoji.textContent = "😺";

    catMessageIndex++;

    if (catMessageIndex >= catMessages.length) {

        catMessageIndex = 0;

    }

});


// =================================
// HIDDEN SWEETS
// =================================

const sweets = document.querySelectorAll(".sweet");

sweets.forEach(function (sweet) {

    sweet.addEventListener("click", function () {

        const message = sweet.dataset.message;

        flowerMessage.textContent = message;

        messageCard.classList.add("show");

    });

});


// =================================
// FALLING FLOWER PETALS
// =================================

const petalContainer = document.getElementById("petalContainer");

const petalSymbols = ["🌸", "🌼", "🌷"];

for (let i = 0; i < 15; i++) {

    const petal = document.createElement("span");

    petal.classList.add("petal");

    petal.textContent =
        petalSymbols[Math.floor(Math.random() * petalSymbols.length)];

    petal.style.left = Math.random() * 100 + "%";

    petal.style.animationDuration =
        (6 + Math.random() * 8) + "s";

    petal.style.animationDelay =
        (Math.random() * 10) + "s";

    petal.style.fontSize =
        (12 + Math.random() * 12) + "px";

    petalContainer.appendChild(petal);

}


// =================================
// MELODY'S LITTLE LETTER
// =================================

const melodyOpenLetter = document.getElementById("openLetter");
const melodyCloseLetter = document.getElementById("closeLetter");
const melodyLetterOverlay = document.getElementById("letterOverlay");


// OPEN LETTER

melodyOpenLetter.addEventListener("click", function () {

    melodyLetterOverlay.classList.add("active");

    document.body.style.overflow = "hidden";

});


// CLOSE LETTER

function closeMelodyLetter() {

    melodyLetterOverlay.classList.remove("active");

    document.body.style.overflow = "";

}


// CLOSE USING THE X BUTTON

melodyCloseLetter.addEventListener("click", closeMelodyLetter);


// CLOSE WHEN CLICKING OUTSIDE THE LETTER

melodyLetterOverlay.addEventListener("click", function (event) {

    if (event.target === melodyLetterOverlay) {

        closeMelodyLetter();

    }

});


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeMelodyLetter();

    }

});


// =================================
// HIDDEN GARDEN SURPRISE
// =================================

const secretBottle = document.getElementById("secretBottle");
const secretMessage = document.getElementById("secretMessage");
const closeSecret = document.getElementById("closeSecret");


// OPEN THE SURPRISE

secretBottle.addEventListener("click", function () {

    secretMessage.classList.add("active");

    document.body.style.overflow = "hidden";

});


// CLOSE THE SURPRISE

function closeSecretMessage() {

    secretMessage.classList.remove("active");

    document.body.style.overflow = "";

}

closeSecret.addEventListener("click", closeSecretMessage);


// CLOSE WHEN CLICKING OUTSIDE THE CARD

secretMessage.addEventListener("click", function (event) {

    if (event.target === secretMessage) {

        closeSecretMessage();

    }

});


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeSecretMessage();

    }

});


// =================================
// TWINKLING NIGHT STARS
// =================================

const starContainer = document.getElementById("starContainer");


// CREATE STARS

for (let i = 0; i < 100; i++) {

    const star = document.createElement("span");

    star.classList.add("star");


    // RANDOM STAR POSITION

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";


    // RANDOM TWINKLING SPEED

    star.style.animationDuration =
        (1 + Math.random() * 3) + "s";


    // RANDOM ANIMATION DELAY

    star.style.animationDelay =
        Math.random() * 3 + "s";

    starContainer.appendChild(star);

}


// =================================
// STORYBOOK SCROLL REVEAL
// =================================

const storySections = document.querySelectorAll(".story-section");

const storyObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.25
    }

);

storySections.forEach(function (section) {

    storyObserver.observe(section);

});


// =====================================
// THE LITTLE MEMORY JAR
// =====================================

const memoryJar = document.getElementById("memoryJar");

const memoryOverlay = document.getElementById("memoryOverlay");

const closeMemory = document.getElementById("closeMemory");

const memoryMessage = document.getElementById("memoryMessage");

const anotherMemory = document.getElementById("anotherMemory");


// LITTLE MESSAGES INSIDE THE JAR

const memoryMessages = [

    "Some people make ordinary days feel a little more special. 🌷",

    "Never forget that you deserve kindness, happiness, and peace. 💗",

    "Even the smallest steps forward are worth celebrating. 🌱",

    "May you always find something beautiful in every new day. 🌼",

    "The world is a little brighter because of the good things you bring into it. ✨",

    "Remember to give yourself the same kindness you give to others. 🦋",

    "Some of life's sweetest moments are the ones we never planned. 🌸",

    "Keep dreaming, keep growing, and never stop believing in yourself. 🌻",

    "You are allowed to take your time. Beautiful things grow slowly. 🌿",

    "May your days be filled with little reasons to smile. ☀️"

];


// KEEP TRACK OF PREVIOUSLY DISPLAYED MESSAGES

let remainingMemories = [];

function getRandomMemory() {

    // REFILL THE LIST WHEN ALL MESSAGES HAVE BEEN DISPLAYED

    if (remainingMemories.length === 0) {

        remainingMemories = [...memoryMessages];

    }

    const randomIndex = Math.floor(
        Math.random() * remainingMemories.length
    );

    return remainingMemories.splice(randomIndex, 1)[0];

}


// DISPLAY A RANDOM MEMORY

function showMemory() {

    memoryMessage.textContent = getRandomMemory();

}


// OPEN THE MEMORY JAR

memoryJar.addEventListener("click", function () {

    memoryOverlay.classList.add("active");

    showMemory();

});


// SHOW ANOTHER MEMORY

anotherMemory.addEventListener("click", function () {

    showMemory();

});


// CLOSE THE MEMORY JAR

closeMemory.addEventListener("click", function () {

    memoryOverlay.classList.remove("active");

});


// CLOSE WHEN CLICKING OUTSIDE THE CARD

memoryOverlay.addEventListener("click", function (event) {

    if (event.target === memoryOverlay) {

        memoryOverlay.classList.remove("active");

    }

});


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        memoryOverlay.classList.remove("active");

    }

});