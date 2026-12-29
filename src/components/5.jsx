import PropTypes from "prop-types";

const recipes = [
  {
    id: "r1",
    name: "Омлет із сиром",
    ingredients: ["Яйця", "Молоко", "Твердий сир", "Сіль"],
    difficulty: 0,
  },
  {
    id: "r2",
    name: "Паста з томатним соусом",
    ingredients: ["Паста", "Томати", "Часник", "Оливкова олія"],
    difficulty: 1,
  },
  {
    id: "r3",
    name: "Домашня лазанья",
    ingredients: ["Листи лазаньї", "Фарш", "Томатний соус", "Бешамель", "Сир"],
    difficulty: 3,
  },
];

function Difficulty({ difficulty }) {
  const labels = {
    0: "Легкий",
    1: "Середній",
    3: "Складний",
  };

  return <p>Складність: {labels[difficulty]}</p>;
}
Difficulty.propTypes = {
  difficulty: PropTypes.oneOf([0, 1, 3]).isRequired,
};

function RecipeCard({ recipe }) {
  return (
    <article>
      <h3>{recipe.name}</h3>
      <Difficulty difficulty={recipe.difficulty} />
      <h4>Інгредієнти:</h4>
      <ul>
        {recipe.ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
    </article>
  );
}
RecipeCard.propTypes = {
  recipe: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    ingredients: PropTypes.arrayOf(PropTypes.string).isRequired,
    difficulty: PropTypes.oneOf([0, 1, 3]).isRequired,
  }).isRequired,
};

export default function Task5() {
  return (
    <section>
      <h2>ДЗ №5</h2>
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </section>
  );
}
