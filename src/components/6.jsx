import PropTypes from "prop-types";
import styled, { createGlobalStyle } from "styled-components";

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

const GlobalStyle = createGlobalStyle`
  body {
    font-family: Arial, sans-serif;
    color: #202938;
  }
`;

const RecipesSection = styled.section`
  max-width: 900px;
  margin: 28px auto;
  padding: 24px;
`;

const RecipeCard = styled.article`
  margin: 16px 0;
  padding: 18px;
  border: 1px solid #d8dee8;
  border-radius: 14px;
  background: ${({ $difficulty }) =>
    $difficulty === 3 ? "#fff1f0" : "#ffffff"};
  border-color: ${({ $difficulty }) =>
    $difficulty === 3 ? "#e5484d" : "#d8dee8"};
  box-shadow: ${({ $difficulty }) =>
    $difficulty === 3 ? "0 4px 16px rgba(229, 72, 77, 0.12)" : "none"};
`;

const DifficultyLabel = styled.p`
  display: inline-block;
  padding: 5px 10px;
  border-radius: 999px;
  background: ${({ $difficulty }) =>
    $difficulty === 3 ? "#b42318" : $difficulty === 1 ? "#f5c451" : "#d1fadf"};
  color: ${({ $difficulty }) => ($difficulty === 3 ? "#ffffff" : "#253044")};
  font-weight: 700;
`;

function Difficulty({ difficulty }) {
  const labels = { 0: "Легкий", 1: "Середній", 3: "Складний" };
  return (
    <DifficultyLabel $difficulty={difficulty}>
      Складність: {labels[difficulty]}
    </DifficultyLabel>
  );
}
Difficulty.propTypes = { difficulty: PropTypes.oneOf([0, 1, 3]).isRequired };

function RecipeItem({ recipe }) {
  return (
    <RecipeCard $difficulty={recipe.difficulty}>
      <h3>{recipe.name}</h3>
      <Difficulty difficulty={recipe.difficulty} />
      <h4>Інгредієнти:</h4>
      <ul>
        {recipe.ingredients.map((ingredient) => (
          <li key={ingredient}>{ingredient}</li>
        ))}
      </ul>
    </RecipeCard>
  );
}
RecipeItem.propTypes = {
  recipe: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    ingredients: PropTypes.arrayOf(PropTypes.string).isRequired,
    difficulty: PropTypes.oneOf([0, 1, 3]).isRequired,
  }).isRequired,
};

export default function Task6() {
  return (
    <>
      <GlobalStyle />
      <RecipesSection>
        <h2>ДЗ №6</h2>
        {recipes.map((recipe) => (
          <RecipeItem key={recipe.id} recipe={recipe} />
        ))}
      </RecipesSection>
    </>
  );
}
