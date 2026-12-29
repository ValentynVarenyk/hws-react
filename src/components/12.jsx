import React from "react";
import PropTypes from "prop-types";

const STORAGE_KEY = "react-phonebook-contacts";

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
          value={name}
          onChange={(event) => setName(event.target.value)}
          pattern="^[a-zA-Zа-яА-ЯіІїЇєЄґҐ]+(([' -][a-zA-Zа-яА-ЯіІїЇєЄґҐ ])?[a-zA-Zа-яА-ЯіІїЇєЄґҐ]*)*$"
          required
        />
      </label>
      <label>
        Number
        <input
          type="tel"
          value={number}
          onChange={(event) => setNumber(event.target.value)}
          pattern="\\+?\\d{1,4}?[-.\\s]?\\(?\\d{1,3}?\\)?[-.\\s]?\\d{1,4}[-.\\s]?\\d{1,4}[-.\\s]?\\d{1,9}"
          required
        />
      </label>
      <button type="submit">Add contact</button>
    </form>
  );
}
ContactForm.propTypes = { onAddContact: PropTypes.func.isRequired };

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

function SearchBox({ value, onChange }) {
  return (
    <label>
      Find contacts by name
      <input value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
SearchBox.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default class PhonebookWithStorage extends React.Component {
  state = {
    contacts: [],
    filter: "",
  };

  componentDidMount() {
    try {
      const savedContacts = localStorage.getItem(STORAGE_KEY);
      if (savedContacts) {
        const parsedContacts = JSON.parse(savedContacts);
        if (Array.isArray(parsedContacts)) {
          this.setState({ contacts: parsedContacts });
        }
      }
    } catch (error) {
      console.error("Не вдалося прочитати контакти з localStorage:", error);
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.contacts !== this.state.contacts) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.contacts));
      } catch (error) {
        console.error("Не вдалося зберегти контакти в localStorage:", error);
      }
    }
  }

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

  changeFilter = (filter) => this.setState({ filter });

  render() {
    const normalizedFilter = this.state.filter.toLowerCase();
    const visibleContacts = this.state.contacts.filter((contact) =>
      contact.name.toLowerCase().includes(normalizedFilter),
    );

    return (
      <section>
        <h2>ДЗ №12</h2>
        <ContactForm onAddContact={this.addContact} />
        <h3>Contacts</h3>
        <SearchBox value={this.state.filter} onChange={this.changeFilter} />
        <ContactList
          contacts={visibleContacts}
          onDeleteContact={this.deleteContact}
        />
      </section>
    );
  }
}
