import TaskCard from "./TaskCard";
import { useDroppable } from "@dnd-kit/core";
function Column({ title, status, tasks, moveTask, deleteTask, editTask }) {
  const { setNodeRef } = useDroppable({
    id: status,
  });
  return (
    <div
      ref={setNodeRef}
      style={{ width: "250px", background: "black", padding: "10px" }}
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
