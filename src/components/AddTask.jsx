import React from "react";

function AddTask({ addTask }) {
  const [title, setTitle] = React.useState("");
  const [description, setDescription] = React.useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
      <input
        type="text"
        placeholder="Add new task"
        className="w-full p-2 rounded-md"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Add Description of the task"
        className="w-full p-2 rounded-md"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button
        onClick={() => {
          if (!title.trim() || !description.trim()) {
            return alert("Please fill in both fields.");
          }
          addTask(title, description);
          setTitle("");
          setDescription("");
        }}
        className="bg-slate-500 p-2 rounded-md text-white w-full"
      >
        Add Task
      </button>
    </div>
  );
}

export default AddTask;
