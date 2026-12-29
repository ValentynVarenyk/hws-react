import PropTypes from "prop-types";

export default function Task1() {
  const name = "Валентин";
  const imageSrc = "https://picsum.photos/seed/react-homework/320/180";
  const imageAlt = "якесь там таке зображення";
  const website = {
    siteName: "Google",
    url: "https://www.google.com/",
  };
  const firstNumber = 12;
  const secondNumber = 8;
  const colors = ["Червоний", "Синій", "Зелений"];

  return (
    <section>
      <h2>ДЗ №1</h2>
      <h1>{name}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={imageSrc} alt={imageAlt} />
      <p>
        Улюблений сайт: <a href={website.url}>{website.siteName}</a>
      </p>
      <p>Сума чисел: {firstNumber + secondNumber}</p>
      <ul>
        {colors.map((color) => (
          <li key={color}>{color}</li>
        ))}
      </ul>
    </section>
  );
}

Task1.propTypes = {};
