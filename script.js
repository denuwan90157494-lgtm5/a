
const openBtn = document.getElementById("openBtn");

const message = document.getElementById("message");

const panda = document.getElementById("panda");

const response = document.getElementById("response");


// Open message

openBtn.addEventListener("click", function () {

    message.classList.remove("hidden");

    openBtn.style.display = "none";

    panda.textContent = "🙈";

    createHearts();

});


// Handle answers

function answer(choice) {

    if (choice === "yes") {

        response.textContent =
            "Aneee! 🥹❤️ Mata godak sathutui!";

        panda.textContent = "🥰";

        createHearts();

    }

    else if (choice === "maybe") {

        response.textContent =
            "Hariii, hodata hithala kiyannako. No pressure ❤️";

        panda.textContent = "🙈";

    }

    else if (choice === "no") {

        response.textContent =
            "Hari, oyage adahasa mata watinawa. ❤️";

        panda.textContent = "🐼";

    }

}


// Floating hearts

function createHearts() {

    const hearts = document.getElementById("hearts");

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.textContent = "❤️";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        heart.style.animationDelay =
            Math.random() * 2 + "s";

        heart.style.animationDuration =
            (4 + Math.random() * 3) + "s";

        hearts.appendChild(heart);

        setTimeout(function () {

            heart.remove();

        }, 8000);

    }

}
