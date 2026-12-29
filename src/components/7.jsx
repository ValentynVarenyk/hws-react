import "./7.css";
import React from "react";
import PropTypes from "prop-types";

class TaskList extends React.Component {
  static tasks = [
    { id: 1, text: "Вивчити JSX" },
    { id: 2, text: "Створити React-компонент" },
    { id: 3, text: "Повторити Props" },
  ];

  removeTask = (taskId) => {
    TaskList.tasks = TaskList.tasks.filter((task) => task.id !== taskId);
    this.forceUpdate();
  };

  render() {
    return (
      <section className="task-list">
        <h2>ДЗ №7</h2>
        <ul>
          {TaskList.tasks.map((task) => (
            <li key={task.id}>
              {task.text}{" "}
              <button type="button" onClick={() => this.removeTask(task.id)}>
                Видалити
              </button>
            </li>
          ))}
        </ul>
      </section>
    );
  }
}

TaskList.propTypes = {};

export default TaskList;
