function TaskCard({ task, moveTask, deleteTask, editTask }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "8px",
        margin: "8px 0",
        background: "black",
      }}
    >
      <p>{task.title}</p>

      <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
        {task.status === "todo" && (
          <button onClick={() => moveTask(task.id, "inprogress")}>
            Move to In Progress
          </button>
        )}

        {task.status === "inprogress" && (
          <>
            <button onClick={() => moveTask(task.id, "todo")}>
              Move to Todo
            </button>

            <button onClick={() => moveTask(task.id, "done")}>
              Move to Done
            </button>
          </>
        )}

        {task.status === "done" && (
          <button onClick={() => moveTask(task.id, "inprogress")}>
            Move to In Progress
          </button>
        )}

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
    </div>
  );
}

export default TaskCard;
