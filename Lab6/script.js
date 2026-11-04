
const button = document.getElementById("loadUser");
const userWindows = document.getElementById("userWindows");

let count = 0;

button.addEventListener("click", function () {
    fetch("https://randomuser.me/api/")
        .then(response => response.json())
        .then(data => {
            const user = data.results[0];
            addUser(user);
        })
        .catch(error => {
            alert("Не вдалося отримати користувача");
            console.log(error);
        });
});

function addUser(user) {
    count++;

    // Створюємо нову картку
    const card = document.createElement("div");
    card.className = "user-window";

    card.style.left = (100 + count * 30) + "px";
    card.style.top = (120 + count * 30) + "px";

    card.innerHTML = `
        <div class="window-header">
            <span>Користувач №${count}</span>
            <button class="close-window">×</button>
        </div>

        <div class="window-content">
            <img src="${user.picture.large}" alt="Фото">
            <h3>${user.name.first} ${user.name.last}</h3>
            <p>Місто: ${user.location.city}</p>
            <p>Країна: ${user.location.country}</p>
            <p>Поштовий індекс: ${user.location.postcode}</p>
        </div>
    `;

    userWindows.appendChild(card);

        // Для хорошого настрою треба рожеве конфеті :)
    const rect = card.getBoundingClientRect();

    confetti({
        particleCount: 90,
        spread: 100,
        startVelocity: 30,
        gravity: 0.8,
        origin: {
            x: (rect.left + rect.width / 2) / window.innerWidth,
            y: (rect.top + rect.height / 2) / window.innerHeight
        },
        colors: ["#805367", "#f7c3ce", "#ffffff", "#e89aaf"],
        disableForReducedMotion: true
    });

    // Закрити картку
    card.querySelector(".close-window").onclick = function () {
        card.remove();
    };

    // Перетягування картки 
    const header = card.querySelector(".window-header");

    header.onmousedown = function (event) {
        if (event.target.tagName === "BUTTON") return;

        let x = event.clientX - card.offsetLeft;
        let y = event.clientY - card.offsetTop;

        document.onmousemove = function (event) {
            card.style.left = (event.clientX - x) + "px";
            card.style.top = (event.clientY - y) + "px";
        };

        document.onmouseup = function () {
            document.onmousemove = null;
            document.onmouseup = null;
        };
    };
}
