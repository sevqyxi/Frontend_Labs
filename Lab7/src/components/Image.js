import { useState } from "react";
import husavik from "../assets/husavik_image.jpg";

function Image() {
  const [images, setImages] = useState([
    { width: 600, height: 400 }
  ]);

  function addImage() {
    setImages([...images, { width: 600, height: 400 }]);
  }

  function increaseImage() {
    if (images.length === 0) return;

    const newImages = [...images];
    const last = newImages.length - 1;

    newImages[last] = {
      width: Math.round(newImages[last].width * 1.2),
      height: Math.round(newImages[last].height * 1.2)
    };

    setImages(newImages);
  }

  function decreaseImage() {
    if (images.length === 0) return;

    const newImages = [...images];
    const last = newImages.length - 1;

    newImages[last] = {
      width: Math.max(1, Math.round(newImages[last].width / 1.2)),
      height: Math.max(1, Math.round(newImages[last].height / 1.2))
    };

    setImages(newImages);
  }

  function deleteImage() {
    setImages(images.slice(0, -1));
  }

  return (
    <div>
      <div id="image-container">
        {images.map((image, index) => (
          <a
            key={index}
            href="https://www.visithusavik.is/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={husavik}
              alt="Хусавік, Ісландія"
              width={image.width}
              height={image.height}
            />
          </a>
        ))}
      </div>

      <div className="buttons">
        <button onClick={addImage}>Додати</button>
        <button onClick={increaseImage}>Збільшити</button>
        <button onClick={decreaseImage}>Зменшити</button>
        <button onClick={deleteImage}>Видалити</button>
      </div>
    </div>
  );
}

export default Image;