var bgMusic = document.getElementById("bg-music");
bgMusic.volume = 0.4;

window.addEventListener("load", function() {
    bgMusic.play().catch(function(error) {
        console.log("Music play failed until user interaction");
    });
});

var allButtons = document.querySelectorAll(".animal");

// שימוש ב-forEach (אלמנט שלא נלמד בכיתה)
allButtons.forEach(function(btn) {
    btn.addEventListener("click", function() {
        var buttonInnerHTML = this.innerHTML;
        makeSound(buttonInnerHTML);
        buttonAnimation(buttonInnerHTML);
        bgMusic.play();
    });
});

document.addEventListener("keypress", function(event) {
    makeSound(event.key);
    buttonAnimation(event.key);
});

function makeSound(key) {
    key = key.toLowerCase();

    switch (key) {
        case "l": // Lion
            var lion = new Audio('./sounds/lion.mp3');
            lion.play();
            break;

        case "e": // Elephant
            var elephant = new Audio('./sounds/elephant.wav');
            elephant.play();
            break;

        case "m": // Monkey
            var monkey = new Audio('./sounds/monkey.wav');
            monkey.play();
            break;

        case "p": // Parrot
            var parrot = new Audio('./sounds/parrot.wav');
            parrot.play();
            break;

        case "s": // Snake
            var snake = new Audio('./sounds/snake.ogg');
            snake.play();
            break;

        case "z": // Zebra
            var zebra = new Audio('./sounds/zebra.wav');
            zebra.play();
            break;

        case "t": // Tiger
            var tiger = new Audio('./sounds/tiger.wav');
            tiger.play();
            break;

        default:
            console.log(key);
    }
}

function buttonAnimation(currentKey) {
    var activeButton = document.querySelector("." + currentKey.toLowerCase());

    if (activeButton) {
        activeButton.classList.add("pressed");

        // שימוש ב-setTimeout (אלמנט שלא נלמד בכיתה)
        setTimeout(function() {
            activeButton.classList.remove("pressed");
        }, 100);
    }
}