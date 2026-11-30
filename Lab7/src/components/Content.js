import React, { Component } from "react";

class Content extends Component {
  constructor(props) {
    super(props);

    this.state = {
      firstActive: false,
      secondActive: false
    };
  }

  changeFirstColor = () => {
    this.setState(prevState => ({
      firstActive: !prevState.firstActive
    }));
  };

  changeSecondColor = () => {
    this.setState(prevState => ({
      secondActive: !prevState.secondActive
    }));
  };

  render() {
    return (
      <div>
        <p>Місце народження: 11 липня, 2007 року, м. Сімферополь</p>

        <p>Освіта: Ліцей №42 м. Києва; НТУУ «КПІ ім. Ігоря Сікорського»</p>

        <p>Хоббі:</p>

        <ul>
          <li>Електрогітара</li>
          <li>Музика</li>

          <li
            id="element7"
            className={this.state.firstActive ? "active-first" : ""}
            onClick={this.changeFirstColor}
          >
            Малювання
          </li>

          <li
            className={this.state.secondActive
              ? "element8 active-second"
              : "element8"}
            onClick={this.changeSecondColor}
          >
            Колекціювання мінералів
          </li>

          <li>Читання</li>
        </ul>

        <p>Улюблені фільми:</p>

        <ol>
          <li>"Waves", 2019</li>
          <li>"Southpaw", 2015</li>
          <li>"Donnie Darko", 2001</li>
          <li>"Interstellar", 2014</li>
          <li>"Call Me by Your Name", 2017</li>
        </ol>

        <p>
          Моє улюблене місто — Хусавік, невелике містечко на півночі Ісландії.<br />
          Воно розташоване на узбережжі затоки Ск'яульфанді та відоме<br />
          як одне з найкращих місць в Ісландії для спостереження за китами. Мені подобається Хусавік<br />
          своєю спокійною атмосферою, мальовничими краєвидами, горами та близькістю до природи.<br />
          Особливо мене приваблює поєднання невеликого затишного міста із суворими ісландськими пейзажами.
        </p>
      </div>
    );
  }
}

export default Content;