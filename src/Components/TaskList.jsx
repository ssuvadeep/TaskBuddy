import { useState } from "react";

export default function TaskList({ tasks, updateTask, deleteTask }) {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const toggleComplete = (task) => {
    updateTask({ ...task, completed: !task.completed });
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = (task) => {
    if (editText.trim() === "") return;
    updateTask({ ...task, text: editText });
    setEditingId(null);
  };

  const isOverdue = (task) =>
    task.dueDate &&
    !task.completed &&
    new Date(task.dueDate) < new Date(new Date().toDateString());

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className={task.completed ? "completed" : ""}>
          <div className="task-info">
            {editingId === task.id ? (
              <input
                className="edit-input"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveEdit(task);
                  if (e.key === "Escape") cancelEdit();
                }}
                autoFocus
              />
            ) : (
              <span>
                {task.text}
                <small>
                  ({task.priority}, {task.category})
                </small>
                {task.dueDate && (
                  <small className={isOverdue(task) ? "overdue" : "due-date"}>
                    {" "}
                    · Due: {task.dueDate}
                  </small>
                )}
              </span>
            )}
          </div>

          <div className="task-actions">
            {editingId === task.id ? (
              <>
                <button onClick={() => saveEdit(task)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <button onClick={() => startEdit(task)}>Edit</button>
            )}
            <button onClick={() => toggleComplete(task)}>
              {task.completed ? "Undo" : "Complete"}
            </button>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}