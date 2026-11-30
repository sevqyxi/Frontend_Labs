import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsCard from "./components/GoodsCard";

import notebook from "./assets/notebook.jpg";
import ipod from "./assets/ipod.jpg";
import book from "./assets/book.jpg";
import camera from "./assets/camera.jpg";
import teapot from "./assets/teapot.jpg";
import pen from "./assets/pen.jpg";

import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <Content />
      <Image />
      <div className="buttons">
        <button onClick={() => (window.location.href = "../../index.html")}>
          До списку лабораторних робіт
        </button>
      </div>

      <section className="goods-section">
        <h2>Objects of Thought</h2>
        <p className="goods-description">A collection of timeless objects</p>

        <div className="goods-gallery">
          <GoodsCard image={notebook} name="Записник Oldschool" price={450} />
          <GoodsCard image={ipod} name="iPod Classic" price={4200} />
          <GoodsCard
            image={book}
            name="Susanna Kaysen - Girl, Interrupted"
            price={380}
          />
          <GoodsCard
            image={camera}
            name="Sony Cyber-shot DSC-RX100 camera"
            price={3800}
          />
          <GoodsCard image={teapot} name="Чайник" price={890} />
          <GoodsCard image={pen} name="Пір'яна ручка" price={520} />
        </div>
      </section>
    </div>
  );
}

export default App;
