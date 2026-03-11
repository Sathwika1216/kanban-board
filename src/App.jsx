import { useState, useEffect } from "react";
import Column from "./components/column";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          { id: 1, title: "Learn React", status: "todo" },
          { id: 2, title: "Build Project", status: "inprogress" },
          { id: 3, title: "Apply Internship", status: "done" },
        ];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: newTaskTitle,
      status: "todo",
    };

    setTasks([...tasks, newTask]);
    setNewTaskTitle("");
  };

  const moveTask = (taskId, newStatus) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, status: newStatus } : task,
    );

    setTasks(updatedTasks);
  };

  const deleteTask = (taskId) => {
    const filteredTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(filteredTasks);
  };

  const editTask = (taskId, newTitle) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, title: newTitle } : task,
    );

    setTasks(updatedTasks);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Kanban Board</h1>

      <div>
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        <Column
          title="Todo"
          tasks={tasks.filter((task) => task.status === "todo")}
          moveTask={moveTask}
          deleteTask={deleteTask}
          editTask={editTask}
        />

        <Column
          title="In Progress"
          tasks={tasks.filter((task) => task.status === "inprogress")}
          moveTask={moveTask}
          deleteTask={deleteTask}
          editTask={editTask}
        />

        <Column
          title="Done"
          tasks={tasks.filter((task) => task.status === "done")}
          moveTask={moveTask}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      </div>
    </div>
  );
}

export default App;
