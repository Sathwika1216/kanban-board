import { useState, useEffect } from "react";
import Column from "./components/column";
import { DndContext } from "@dnd-kit/core";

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
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;
    const taskId = active.id;
    const newStatus = over.data?.current?.status || over.id;
    moveTask(taskId, newStatus);
  };

  return (
    <div>
      <div>
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        ></input>
        <button onClick={handleAddTask}>Add Task</button>
      </div>
      <h1>Kanban Board</h1>
      <DndContext onDragEnd={handleDragEnd}>
        <div style={{ display: "flex", gap: "20px" }}>
          <Column
            title="Todo"
            status="todo"
            tasks={tasks.filter((task) => task.status === "todo")}
            moveTask={moveTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />

          <Column
            title="In Progress"
            status="inprogress"
            tasks={tasks.filter((task) => task.status === "inprogress")}
            moveTask={moveTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />

          <Column
            title="Done"
            status="done"
            tasks={tasks.filter((task) => task.status === "done")}
            moveTask={moveTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        </div>
      </DndContext>
    </div>
  );
}
export default App;
