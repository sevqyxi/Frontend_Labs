
const form = document.getElementById("studentForm");

const fields = [
    {
        id: "fullName",
        name: "ПІБ",
        regex: /^[A-Za-zА-Яа-яІіЇїЄєҐґ'’-]+ [A-Za-zА-Яа-яІіЇїЄєҐґ]\.[A-Za-zА-Яа-яІіЇїЄєҐґ]\.$/
    },
    {
        id: "variant",
        name: "Варіант",
        regex: /^(?:[1-9]|1[0-5])$/
    },
    {
        id: "group",
        name: "Група",
        regex: /^[A-Za-zА-Яа-яІіЇїЄєҐґ]{2}-[0-9]{2}$/
    },
    {
        id: "phone",
        name: "Телефон",
        regex: /^\([0-9]{3}\)-[0-9]{3}-[0-9]{2}-[0-9]{2}$/
    },
    {
        id: "idCard",
        name: "ID-card",
        regex: /^[A-Za-zА-Яа-яІіЇїЄєҐґ]{2} №[0-9]{6}$/
    }
];


form.addEventListener("submit", function(event) {
    event.preventDefault();

    let isValid = true;
    const result = [];

    fields.forEach(function(field) {
        const input = document.getElementById(field.id);
        const value = input.value.trim();

        if (!field.regex.test(value)) {
            input.classList.add("error");
            isValid = false;
        } else {
            input.classList.remove("error");
            result.push([field.name, value]);
        }
    });

    const resultSection = document.getElementById("resultSection");
    const resultTable = document.querySelector("#resultTable tbody");

    resultSection.hidden = true;
    resultTable.innerHTML = "";

    if (isValid) {
        result.forEach(function(item) {
            const row = document.createElement("tr");
            const nameCell = document.createElement("td");
            const valueCell = document.createElement("td");

            nameCell.textContent = item[0];
            valueCell.textContent = item[1];

            row.append(nameCell, valueCell);
            resultTable.appendChild(row);
        });

        resultSection.hidden = false;
    }
});

form.addEventListener("reset", function() {
    fields.forEach(function(field) {
        document.getElementById(field.id).classList.remove("error");
    });

    document.getElementById("resultSection").hidden = true;
    document.querySelector("#resultTable tbody").innerHTML = "";
});

fields.forEach(function(field) {
    const input = document.getElementById(field.id);

    input.addEventListener("input", function() {
        input.classList.remove("error");
    });
});

document.getElementById("autofillBtn").addEventListener("click", function() {
    const testData = {
        fullName: "Меджитова С.М.",
        variant: "1",
        group: "ІО-46",
        phone: "(099)-200-72-98",
        idCard: "СМ №123456"
    };

    Object.keys(testData).forEach(function(id) {
        const input = document.getElementById(id);
        input.value = testData[id];
        input.classList.remove("error");
    });

    document.getElementById("resultSection").hidden = true;
    document.querySelector("#resultTable tbody").innerHTML = "";
});

// Завдання 2 -- Інтерактивна таблиця 6x6

const colorTable = document.querySelector("#colorTable tbody");
const tableColor = document.getElementById("tableColor");

let number = 1;

// Створення таблиці 6x6
for (let row = 0; row < 6; row++) {
    const tr = document.createElement("tr");

    for (let col = 0; col < 6; col++) {
        const td = document.createElement("td");
        td.textContent = number;

        if (number === 1) {
            td.classList.add("active-cell");

            // При наведенні щоб з'являвся випадковий колір
            td.addEventListener("mouseover", function() {
                const randomColor =
                    "#" + Math.floor(Math.random() * 16777216)
                        .toString(16)
                        .padStart(6, "0");

                td.style.backgroundColor = randomColor;
            });

            // Одне натискання - колір клітинки
            td.addEventListener("click", function() {
                td.style.backgroundColor = tableColor.value;
            });

            // Подвійний клік: колір усього рядка
            td.addEventListener("dblclick", function() {
                const cells = tr.querySelectorAll("td");

                cells.forEach(function(cell) {
                    cell.style.backgroundColor = tableColor.value;
                });
            });
        }

        tr.appendChild(td);
        number++;
    }

    colorTable.appendChild(tr);
}

