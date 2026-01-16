let images = [
    "mom1.jpg",
    "mom2.jpg",
    "mom3.jpg",
    "mom4.jpg",
    "mom5.jpg",
    "mom6.jpg",
    "mom7.jpg",
    "mom8.jpg"
];

let index = 0;
let intervalStarted = false;

function showSurprise() {
    document.getElementById("gallery").classList.remove("hidden");

    // play music
    let music = document.getElementById("bgm");
    music.play();

    if (!intervalStarted) {
        intervalStarted = true;

        setInterval(() => {
            index = (index + 1) % images.length;
            document.getElementById("slide").src = images[index];
        }, 2000);
    }
}
