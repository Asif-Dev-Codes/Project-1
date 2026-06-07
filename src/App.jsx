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

    display: "flex",
    justifyContent: "center",
    alignItems: "center",

    padding: "20px",
  },

  container: {
    width: "100%",
    maxWidth: "500px",

    backgroundColor: "white",

    padding: "30px",

    borderRadius: "15px",

    boxShadow:
      "0 10px 30px rgba(0,0,0,0.3)",

    fontFamily: "Arial",
  },

  heading: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#222",
  },

  inputContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },

  input: {
    flex: 1,

    padding: "12px",

    borderRadius: "8px",

    border: "1px solid #ccc",

    fontSize: "16px",

    outline: "none",
  },

  addButton: {
    padding: "12px 18px",

    backgroundColor: "#222",

    color: "white",

    border: "none",

    borderRadius: "8px",

    cursor: "pointer",

    fontWeight: "bold",
  },

  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },

  emptyText: {
    textAlign: "center",
    color: "gray",
    marginTop: "20px",
  },

  listItem: {
    backgroundColor: "#f5f5f5",

    padding: "12px",

    marginBottom: "12px",

    borderRadius: "10px",

    display: "flex",

    justifyContent: "space-between",

    alignItems: "center",

    gap: "10px",
  },

  taskText: {
    fontSize: "16px",
    wordBreak: "break-word",
  },

  buttonGroup: {
    display: "flex",
    gap: "8px",
  },

  completeButton: {
    backgroundColor: "green",

    color: "white",

    border: "none",

    padding: "7px 12px",

    borderRadius: "6px",

    cursor: "pointer",
  },

  undoButton: {
    backgroundColor: "#ff9800",

    color: "white",

    border: "none",

    padding: "7px 12px",

    borderRadius: "6px",

    cursor: "pointer",
  },

  deleteButton: {
    backgroundColor: "crimson",

    color: "white",

    border: "none",

    padding: "7px 12px",

    borderRadius: "6px",

    cursor: "pointer",
  },
};

export default App;