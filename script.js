const letters = {
    "miss-you": {
        title: "Open When <br> You Miss Me",
        message:
            "12,206 km and 6 hours apart. It's funny how someone can be so far away, yet never feel far from my heart. I dream of the day when I can finally hold your hand, steal your hugs, annoy you in person, and give you proper kisses instead of sending them through a screen. Until then, whenever you miss me, imagine me sitting beside you, holding your hand and making silly jokes just to see you smile. I wish I could be there for all your little moments, even the ordinary ones. En attendant, je t'embrasse très fort, mon cœur ❤️"
    },

    "bad-day": {
        title: "Open When<br> You're Having A Bad Day",
        message:
            "Oh là là! Is it one of those days when absolutely nothing wants to cooperate? Work is annoying, the microwave is broken, the fridge is empty, and Bordeaux has forgotten what sunshine looks like. I know some days can be exhausting, and everything seems to go wrong at once. But don't let one terrible day convince you that everything is terrible. Eat something delicious, take a break, or go hang out with the gang. If I were there, I'd bring you snacks, give you a big hug, and offer my famously amazing foot massages. Courage, mon cœur. Je crois en toi! ❤️"
    },

    "need-a-hug": {
        title: "Open When <br> You Need A Hug",
        message:
            "Come here, babe. You deserve the biggest, warmest hug. I want you to know how proud I am of you. I know you've been through a lot, and I've seen how hard you work on yourself, not only for your own growth but also for the people you genuinely care about. You're one of the bravest, kindest, and most thoughtful people I know. I hope you never forget that you don't have to carry everything on your own. You can always lean on me, share your worries, or simply sit quietly with me. I'm always here babe ❤️"
    },

    "cant-sleep": {
        title: "Open When <br> You Can't Sleep",
        message:
            "If you're reading this because you can't sleep, I hope you'll give yourself a little break tonight. I know how easily you get caught up trying to solve work problems, even when it's already late. But you deserve some rest too, babe. Have a little snack, maybe dinosaur biscuits or waffles with mint tea. And please don't spend the rest of the night doomscrolling or playing GTA. Hahaha. Put your phone aside, get comfortable, and let tomorrow deal with tomorrow's problems. For now, your only mission is getting some sleep. I wish I could be there beside you so we could talk and cuddle until you fall asleep. Bonne nuit, fais de beaux rêves babe ❤️"
    },

    "love-you": {
        title: "Open When <br> You Need To Know I Love You",
        message:
            "I love you so much, Geoffrey Mollet. I hope you never doubt how special you are to me. I love your laugh, your humour, your way of thinking, your little imperfections, and all the things that make you different from anyone else. You're the person I want to tell everything to, the one I want to share my happiness with, and the one I wish I could hold whenever life gets a little difficult. I want to keep loving you, supporting you, listening to your stories, and growing with you. I really hope we get to spend many beautiful years together. I love you babe ❤️❤️❤️"
    },

    "we-fight": {
        title: "Open When <br> We're Having A Fight",
        message:
            "This is the hardest part of all. I know sometimes things don't come easily between us. Sometimes I hurt you, and sometimes you hurt me. We don't always think alike or see things from the same perspective. We have very different personalities, and sometimes we clash more than we'd like to admit. But no matter how different we are, I don't want us to forget that we're on the same team. I don't want us to become enemies just because we're having a difficult moment. I want us to listen, understand each other, and learn from our mistakes. I know we won't always get everything right, but I hope we can keep treating each other with love and respect, even when we're upset. I love you, and I don't want one difficult day to make us forget all the good things we share ❤️"
    },
};

//fetching the letter name
const params = new URLSearchParams(window.location.search);
const letterId = params.get("letter");

const letter = letters[letterId];

if (letter) {
    document.getElementById("letter-title").innerHTML = letter.title;
    document.getElementById("letter-message").textContent=letter.message;
} else {
     document.getElementById("letter-title").textContent = "Letter not found.";
    document.getElementById("letter-message").textContent = "Hmm this letter doesn't seem to exist.";
}

const letterText = document.querySelector(".letter-text");
const gif = document.querySelector(".opening-gif");

setTimeout(() => {
    gif.src="images/letter-final.png";
    letterText.classList.remove("hidden");
}, 1200);
// ---------- LETTER SOUNDS ----------
const pageSound = new Audio("sounds/page-turn.mp3");
const letterMusic = new Audio("sounds/lofi.mp3");
letterMusic.loop = true;

function playSounds() {
    // start the song silently, so phones allow it
    letterMusic.muted = true;
    letterMusic.play().catch(() => {});

    pageSound.play().then(() => {
        document.removeEventListener("click", playSounds);
        setTimeout(() => {
            letterMusic.currentTime = 0;
            letterMusic.muted = false;
        }, 1200);
    }).catch(() => {}); // blocked: waits for a tap
}

document.addEventListener("click", playSounds);
playSounds();
document.body.appendChild(Object.assign(document.createElement("script"), { src: "cute.js" }));