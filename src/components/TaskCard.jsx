import { useDraggable } from "@dnd-kit/core";

function TaskCard({ task, moveTask, deleteTask, editTask }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = {
    border: "1px solid gray",
    padding: "8px",
    margin: "8px 0",
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined,
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      <p>{task.title}</p>

      <button onClick={() => deleteTask(task.id)}>Delete</button>

      <button
        onClick={() => {
          const newTitle = prompt("Edit task:", task.title);
          if (newTitle) editTask(task.id, newTitle);
        }}
      >
        Edit
      </button>
    </div>
  );
}

export default TaskCard;
