import { useEffect, useState } from "react";

function App() {

  // Load tasks from localStorage
  const [tasks, setTasks] = useState(() => {

    const savedTasks = localStorage.getItem("tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [];
  });

  const [task, setTask] = useState("");

  // Save tasks whenever tasks change
  useEffect(() => {

    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);

  // Add Task
  const addTask = () => {

    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      {
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  // Delete Task
  const deleteTask = (indexToDelete) => {

    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    );

    setTasks(updatedTasks);
  };

  // Complete / Undo Task
  const toggleComplete = (clickedIndex) => {

    const updatedTasks = tasks.map((item, index) => {

      if (index === clickedIndex) {

        return {
          ...item,
          completed: !item.completed,
        };
      }

      return item;
    });

    setTasks(updatedTasks);
  };

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        <h1 style={styles.heading}>
          React Todo App
        </h1>

        {/* Input Section */}
        <div style={styles.inputContainer}>

          <input
            type="text"
            placeholder="Enter a task..."
            style={styles.input}
            value={task}
            onChange={(e) => setTask(e.target.value)}

            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
          />

          <button
            style={styles.addButton}
            onClick={addTask}
          >
            Add
          </button>

        </div>

        {/* Task List */}
        <ul style={styles.list}>

          {tasks.length === 0 ? (
            <p style={styles.emptyText}>
              No tasks added yet.
            </p>
          ) : (
            tasks.map((item, index) => (

              <li
                key={index}
                style={styles.listItem}
              >

                <span
                  style={{
                    ...styles.taskText,

                    textDecoration: item.completed
                      ? "line-through"
                      : "none",

                    opacity: item.completed
                      ? 0.6
                      : 1,
                  }}
                >
                  {item.text}
                </span>

                <div style={styles.buttonGroup}>

                  <button
                    style={
                      item.completed
                        ? styles.undoButton
                        : styles.completeButton
                    }

                    onClick={() =>
                      toggleComplete(index)
                    }
                  >
                    {item.completed
                      ? "Undo"
                      : "Complete"}
                  </button>

                  <button
                    style={styles.deleteButton}
                    onClick={() =>
                      deleteTask(index)
                    }
                  >
                    Delete
                  </button>

                </div>

              </li>
            ))
          )}

        </ul>

      </div>

    </div>
  );
}
const styles = {

  page: {
    minHeight: "100vh",

    background:
      "linear-gradient(135deg, #0f172a, #1e293b, #334155)",

    display: "flex",

    justifyContent: "center",

    alignItems: "center",

    padding: "20px",

    boxSizing: "border-box",
  },

  container: {
    width: "100%",

    maxWidth: "550px",

    background:
      "rgba(255,255,255,0.08)",

    backdropFilter: "blur(12px)",

    border: "1px solid rgba(255,255,255,0.1)",

    padding: "25px",

    borderRadius: "20px",

    boxShadow:
      "0 8px 30px rgba(0,0,0,0.3)",

    fontFamily: "Arial",

    color: "white",
  },

  heading: {
    textAlign: "center",

    marginBottom: "25px",

    fontSize: "2rem",

    fontWeight: "bold",

    letterSpacing: "1px",
  },

  inputContainer: {
    display: "flex",

    gap: "10px",

    marginBottom: "20px",

    flexWrap: "wrap",
  },

  input: {
    flex: 1,

    minWidth: "200px",

    padding: "14px",

    borderRadius: "10px",

    border: "none",

    outline: "none",

    fontSize: "16px",

    backgroundColor: "rgba(255,255,255,0.15)",

    color: "white",
  },

  addButton: {
    padding: "14px 20px",

    background:
      "linear-gradient(to right, #22c55e, #16a34a)",

    color: "white",

    border: "none",

    borderRadius: "10px",

    cursor: "pointer",

    fontWeight: "bold",

    transition: "0.3s",
  },

  list: {
    listStyle: "none",

    padding: 0,

    margin: 0,
  },

  emptyText: {
    textAlign: "center",

    color: "#cbd5e1",

    marginTop: "20px",
  },

  listItem: {
    background:
      "rgba(255,255,255,0.1)",

    padding: "15px",

    marginBottom: "12px",

    borderRadius: "12px",

    display: "flex",

    justifyContent: "space-between",

    alignItems: "center",

    gap: "12px",

    flexWrap: "wrap",
  },

  taskText: {
    fontSize: "16px",

    flex: 1,

    wordBreak: "break-word",
  },

  buttonGroup: {
    display: "flex",

    gap: "8px",

    flexWrap: "wrap",
  },

  completeButton: {
    background:
      "linear-gradient(to right, #22c55e, #15803d)",

    color: "white",

    border: "none",

    padding: "8px 14px",

    borderRadius: "8px",

    cursor: "pointer",

    fontWeight: "bold",
  },

  undoButton: {
    background:
      "linear-gradient(to right, #f59e0b, #d97706)",

    color: "white",

    border: "none",

    padding: "8px 14px",

    borderRadius: "8px",

    cursor: "pointer",

    fontWeight: "bold",
  },

  deleteButton: {
    background:
      "linear-gradient(to right, #ef4444, #dc2626)",

    color: "white",

    border: "none",

    padding: "8px 14px",

    borderRadius: "8px",

    cursor: "pointer",

    fontWeight: "bold",
  },
};