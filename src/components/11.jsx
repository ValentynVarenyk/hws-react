import "./11.css";
import React from "react";
import PropTypes from "prop-types";

const initialContacts = [
  { id: "c1", name: "Rosie Simpson", number: "459-12-56" },
  { id: "c2", name: "Hermione Kline", number: "443-89-12" },
  { id: "c3", name: "Eden Clements", number: "645-17-79" },
];

function ContactForm({ onAddContact }) {
  const [name, setName] = React.useState("");
  const [number, setNumber] = React.useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onAddContact({ name: name.trim(), number: number.trim() });
    setName("");
    setNumber("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name
        <input
          type="text"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          pattern="^[a-zA-Zа-яА-ЯіІїЇєЄґҐ]+(([' -][a-zA-Zа-яА-ЯіІїЇєЄґҐ ])?[a-zA-Zа-яА-ЯіІїЇєЄґҐ]*)*$"
          title="Ім'я може містити літери, апостроф, дефіс і пробіли"
          required
        />
      </label>
      <label>
        Number
        <input
          type="tel"
          name="number"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
          pattern="\\+?\\d{1,4}?[-.\\s]?\\(?\\d{1,3}?\\)?[-.\\s]?\\d{1,4}[-.\\s]?\\d{1,4}[-.\\s]?\\d{1,9}"
          title="Номер може містити цифри, пробіли, дефіси, дужки та починатися з +"
          required
        />
      </label>
      <button type="submit">Add contact</button>
    </form>
  );
}
ContactForm.propTypes = { onAddContact: PropTypes.func.isRequired };

function SearchBox({ value, onChange }) {
  return (
    <label>
      Find contacts by name
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
SearchBox.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

function ContactList({ contacts, onDeleteContact }) {
  return (
    <ul>
      {contacts.map((contact) => (
        <li key={contact.id}>
          {contact.name}: {contact.number}{" "}
          <button type="button" onClick={() => onDeleteContact(contact.id)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
ContactList.propTypes = {
  contacts: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      number: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onDeleteContact: PropTypes.func.isRequired,
};

export default class Phonebook11 extends React.Component {
  state = {
    contacts: initialContacts,
    filter: "",
  };

  addContact = ({ name, number }) => {
    const exists = this.state.contacts.some(
      (contact) => contact.name.toLowerCase() === name.toLowerCase(),
    );

    if (exists) {
      window.alert(`${name} is already in contacts.`);
      return;
    }

    this.setState((prevState) => ({
      contacts: [
        ...prevState.contacts,
        { id: `${Date.now()}-${Math.random()}`, name, number },
      ],
    }));
  };

  deleteContact = (contactId) => {
    this.setState((prevState) => ({
      contacts: prevState.contacts.filter(
        (contact) => contact.id !== contactId,
      ),
    }));
  };

  changeFilter = (filter) => {
    this.setState({ filter });
  };

  getVisibleContacts = () => {
    const normalizedFilter = this.state.filter.toLowerCase();
    return this.state.contacts.filter((contact) =>
      contact.name.toLowerCase().includes(normalizedFilter),
    );
  };

  render() {
    return (
      <section className="phonebook">
        <h2>ДЗ №11</h2>
        <ContactForm onAddContact={this.addContact} />
        <h3>Contacts</h3>
        <SearchBox value={this.state.filter} onChange={this.changeFilter} />
        <ContactList
          contacts={this.getVisibleContacts()}
          onDeleteContact={this.deleteContact}
        />
      </section>
    );
  }
}
