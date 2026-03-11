import TaskCard from "./TaskCard";

function Column({ title, tasks, moveTask, deleteTask, editTask }) {
  return (
    <div
      style={{
        width: "250px",
        background: "black",
        padding: "10px",
        borderRadius: "8px",
      }}
    >
      <h2>{title}</h2>

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          moveTask={moveTask}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      ))}
    </div>
  );
}

export default Column;
