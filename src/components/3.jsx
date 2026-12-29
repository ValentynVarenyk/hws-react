import PropTypes from "prop-types";

const profile = {
  username: "johndoe",
  tag: "johndoe",
  location: "Київ, Україна",
  avatar: "https://i.pravatar.cc/150?img=12",
  stats: [
    { label: "Followers", quantity: 5603 },
    { label: "Views", quantity: 4827 },
    { label: "Likes", quantity: 1308 },
  ],
};

const transactionItems = [
  { id: "t1", type: "Deposit", amount: "100", currency: "USD" },
  { id: "t2", type: "Payment", amount: "250", currency: "EUR" },
  { id: "t3", type: "Withdrawal", amount: "150", currency: "USD" },
];

function Profile({ username, tag, location, avatar, stats }) {
  return (
    <div>
      <img src={avatar} alt={`${username} avatar`} width="120" />
      <p>{username}</p>
      <p>@{tag}</p>
      <p>{location}</p>
      <ul>
        {stats.map(({ label, quantity }) => (
          <li key={label}>
            <span>{label}: </span>
            <span>{quantity}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
Profile.propTypes = {
  username: PropTypes.string.isRequired,
  tag: PropTypes.string.isRequired,
  location: PropTypes.string,
  avatar: PropTypes.string.isRequired,
  stats: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      quantity: PropTypes.number.isRequired,
    }),
  ).isRequired,
};

function Statistics({ title, stats }) {
  return (
    <section>
      {title && <h3>{title}</h3>}
      <ul>
        {stats.map(({ id, label, percentage }) => (
          <li key={id}>
            <span>{label}: </span>
            <span>{percentage}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
Statistics.propTypes = {
  title: PropTypes.string,
  stats: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      percentage: PropTypes.number.isRequired,
    }),
  ).isRequired,
};

function FriendListItem({ avatar, name, isOnline }) {
  return (
    <li>
      <span>{isOnline ? "В мережі" : "Не в мережі"}</span>
      <img src={avatar} alt="User avatar" width="48" />
      <p>{name}</p>
    </li>
  );
}
FriendListItem.propTypes = {
  avatar: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  isOnline: PropTypes.bool.isRequired,
};

function FriendList({ friends }) {
  return (
    <ul>
      {friends.map((friend) => (
        <FriendListItem key={friend.id} {...friend} />
      ))}
    </ul>
  );
}
FriendList.propTypes = {
  friends: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      avatar: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      isOnline: PropTypes.bool.isRequired,
    }),
  ).isRequired,
};

function TransactionHistory({ items }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Type</th>
          <th>Amount</th>
          <th>Currency</th>
        </tr>
      </thead>
      <tbody>
        {items.map(({ id, type, amount, currency }) => (
          <tr key={id}>
            <td>{type}</td>
            <td>{amount}</td>
            <td>{currency}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
TransactionHistory.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      type: PropTypes.string.isRequired,
      amount: PropTypes.string.isRequired,
      currency: PropTypes.string.isRequired,
    }),
  ).isRequired,
};

export default function Task3() {
  const stats = [
    { id: "s1", label: ".docx", percentage: 4 },
    { id: "s2", label: ".mp3", percentage: 14 },
    { id: "s3", label: ".pdf", percentage: 41 },
    { id: "s4", label: ".mp4", percentage: 12 },
  ];

  const friends = [
    {
      id: "f1",
      name: "Роман",
      avatar: "https://i.pravatar.cc/48?img=11",
      isOnline: true,
    },
    {
      id: "f2",
      name: "Ірина",
      avatar: "https://i.pravatar.cc/48?img=32",
      isOnline: false,
    },
    {
      id: "f3",
      name: "Олексій",
      avatar: "https://i.pravatar.cc/48?img=13",
      isOnline: true,
    },
  ];

  return (
    <section>
      <h2>ДЗ №3</h2>
      <h3>Профіль</h3>
      <Profile {...profile} />
      <h3>Статистика</h3>
      <Statistics title="Upload stats" stats={stats} />
      <h3>Список друзів</h3>
      <FriendList friends={friends} />
      <h3>Історія транзакцій</h3>
      <TransactionHistory items={transactionItems} />
    </section>
  );
}
