import PropTypes from "prop-types";

const statistics = [
  { id: "st1", label: ".docx", percentage: 4 },
  { id: "st2", label: ".mp3", percentage: 14 },
  { id: "st3", label: ".pdf", percentage: 41 },
  { id: "st4", label: ".mp4", percentage: 12 },
];

const friends = [
  {
    id: "fr1",
    name: "Роман",
    avatar: "https://i.pravatar.cc/48?img=11",
    isOnline: true,
  },
  {
    id: "fr2",
    name: "Ірина",
    avatar: "https://i.pravatar.cc/48?img=32",
    isOnline: false,
  },
  {
    id: "fr3",
    name: "Олексій",
    avatar: "https://i.pravatar.cc/48?img=13",
    isOnline: true,
  },
];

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

function FriendList({ friends: friendItems }) {
  return (
    <ul>
      {friendItems.map((friend) => (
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

export default function Task4() {
  return (
    <section>
      <h2>ДЗ №4</h2>
      <Statistics title="Upload stats" stats={statistics} />
      <FriendList friends={friends} />
    </section>
  );
}
