import { useState } from "react";
import { getHeaderAuth } from "../Service/API";

export const TaskCard = ({ task, refresh, setRefresh }) => {
  const baseURL = import.meta.env.VITE_BASE_URL;
  const [show, setShow] = useState(false);
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Do you want to delete this task?");
    if (!confirmDelete) return;
    try {
      await fetch(`${baseURL}/tasks/${id}`, {
        method: "DELETE",
        headers: getHeaderAuth(),
      });
      setRefresh(!refresh);
    } catch (error) {
      console.error(error);
    }
  };
  const handleEdit = async (id, status) => {
    await fetch(`${baseURL}/tasks/${id}`, {
      method: "PATCH",
      headers: getHeaderAuth(),
      body: JSON.stringify({ status: status }),
    });
    setRefresh(!refresh);
    setShow(!show);
  };
  return (
    <div>
      <div className="bg-white min-w-2xl max-w-2xs  flex flex-col gap-5 border-l-blue-400 border-l-5 p-3 rounded-r-md">
        <h3 className="text-xl">
          {task.title} - {task.status}
        </h3>
        {show && (
          <select
            onChange={(e) => handleEdit(task._id, e.target.value)}
            className="bg-blue-100 outline-0 rounded-xs"
            value={task.status}
          >
            <option value="todo">Todo</option>
            <option value="in-progress">In-progress</option>
            <option value="completed">completed</option>
          </select>
        )}

        <div className="flex justify-between h-auto">
          {show ? (
            <button
              onClick={() => setShow(!show)}
              className="bg-blue-500 p-1 rounded-md w-13 text-white cursor-pointer"
            >
              Cancel
            </button>
          ) : (
            <button
              onClick={() => setShow(!show)}
              className="bg-blue-500 p-1 rounded-md w-13 text-white cursor-pointer"
            >
              Edit
            </button>
          )}
          <button
            onClick={() => handleDelete(task._id)}
            className="bg-red-500 p-1 rounded-md text-white cursor-pointer font-semibold"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
