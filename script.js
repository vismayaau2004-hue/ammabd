let images = [
    "photos/mom1.jpg",
    "photos/mom2.jpg",
    "photos/mom3.jpg",
    "photos/mom4.jpg",
    "photos/mom5.jpg",
    "photos/mom6.jpg",
    "photos/mom7.jpg",
    "photos/mom8.jpg"
];

let index = 0;
let intervalStarted = false;

function showSurprise() {
    // Show slideshow
    document.getElementById("gallery").classList.remove("hidden");

    // Play music safely
    let music = document.getElementById("bgm");
    let playPromise = music.play();

    if (playPromise !== undefined) {
        playPromise
            .then(_ => {
                // Music started
                console.log("Music is playing!");
            })
            .catch(error => {
                console.log("Music could not play:", error);
            });
    }

    // Start slideshow
    if (!intervalStarted) {
        intervalStarted = true;
        setInterval(() => {
            index = (index + 1) % images.length;
            document.getElementById("slide").src = images[index];
        }, 2000);
    }
}
