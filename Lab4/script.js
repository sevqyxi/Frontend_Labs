// Пошук 7-го елемента за ID
const element7 = document.getElementById("element7");

// Пошук 8-го елемента через CSS-селектор
const element8 = document.querySelector(".element8");

// Зміна кольору 7-го елемента
element7.addEventListener("click", function () {
  element7.classList.toggle("active-first");
});

// Зміна кольору 8-го елемента
element8.addEventListener("click", function () {
  element8.classList.toggle("active-second");
});


// 2 завдання

const imageContainer = document.getElementById("image-container");

// Функція пошуку останнього зображення
function getLastImage() {
  const images = imageContainer.querySelectorAll("img");
  return images.length > 0 ? images[images.length - 1] : null;
}

// Кнопка додавання зображення
document.getElementById("add").addEventListener("click", function () {
  const link = document.createElement("a");
  link.href = "https://www.visithusavik.is/";
  link.target = "_blank";

  const image = document.createElement("img");
  image.src = "husavik_image.jpg";
  image.alt = "Хусавік, Ісландія";
  image.width = 600;
  image.height = 400;

  link.appendChild(image);
  imageContainer.appendChild(link);
});

// Збільшення розміру зображення
document.getElementById("increase").addEventListener("click", function () {
  const image = getLastImage();

  if (image) {
    image.width = Math.round(image.width * 1.2);
    image.height = Math.round(image.height * 1.2);
  }
});

// зменшення розміру зображення
document.getElementById("decrease").addEventListener("click", function () {
  const image = getLastImage();

  if (image) {
    image.width = Math.max(1, Math.round(image.width / 1.2));
    image.height = Math.max(1, Math.round(image.height / 1.2));
  }
});

// Кнопка видалення зображення
document.getElementById("delete").addEventListener("click", function () {
  const image = getLastImage();

  if (image) {
    image.parentElement.remove();
  }
});
