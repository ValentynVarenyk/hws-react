import PropTypes from "prop-types";

function Greeting({ name }) {
  return <h3>Привіт, {name}!</h3>;
}
Greeting.propTypes = { name: PropTypes.string.isRequired };

function Message({ text }) {
  return <p>{text}</p>;
}
Message.propTypes = { text: PropTypes.string.isRequired };

function Button({ onClick }) {
  return (
    <button type="button" onClick={onClick}>
      Натисни мене
    </button>
  );
}
Button.propTypes = { onClick: PropTypes.func.isRequired };

export default function Task2() {
  const handleClick = () => {
    console.log("Кнопку натиснуто!");
  };

  return (
    <section>
      <h2>ДЗ №2</h2>
      <Greeting name="Валентин" />
      <Message text="Це довільне повідомлення від компонента Message." />
      <Button onClick={handleClick} />
    </section>
  );
}
