const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const msg = document.getElementById("message");
const audio = document.getElementById("audio");

// --------------------
// ΟΧΙ κουμπί (desktop + mobile)
// --------------------
function moveNoButton() {
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

// --------------------
// Floating hearts function
// --------------------
function createHeart(x, y) {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.textContent = "❤️";
    heart.style.left = x + "px";
    heart.style.top = y + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1500);
}

// --------------------
// ΝΑΙ κουμπί (desktop + mobile)
// --------------------
function playYes(e) {
    // Μήνυμα
    msg.textContent = "Το ήξερα μωράκι μου οτι δεν μπορείς να μου αντισταθείς 💕🥰";

    // Θέση κλικ / touch
    let x, y;
    if (e.type === "touchstart") {
        x = e.touches[0].clientX;
        y = e.touches[0].clientY;
    } else {
        x = e.clientX;
        y = e.clientY;
    }

    // Παράγει 10 καρδούλες γύρω από το σημείο
    for (let i = 0; i < 10; i++) {
        const offsetX = (Math.random() - 0.5) * 50;
        const offsetY = (Math.random() - 0.5) * 50;
        createHeart(x + offsetX, y + offsetY);
    }

    // Παίζει μουσική
    if (audio) audio.play();
}

// Συνδέουμε και click και touchstart
yesBtn.addEventListener("click", playYes);
yesBtn.addEventListener("touchstart", playYes);
