import { useState } from "react";
import { TaskCard } from "../Components/TaskCard.jsx";
import { useEffect } from "react";
import { getHeaderAuth } from "../Service/API.jsx";
export const Dashboard = () => {
  const baseURL = import.meta.env.VITE_BASE_URL;
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [search, setSearch] = useState("");
  const [debouncing, setDebouncing] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [refresh, setRefresh] = useState(false);

  //debouncing  logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncing(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        `${baseURL}/tasks/?keyword=${debouncing}&page=${page}`,
        {
          method: "GET",
          headers: getHeaderAuth(),
        },
      );
      const data = await res.json();
      setTasks(data.tasks || []);
      setTotalPages(data.totalPages);
    };
    fetchData();
  }, [refresh, debouncing, page]);

  const addTask = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${baseURL}/tasks/`, {
        method: "POST",
        headers: getHeaderAuth(),
        body: JSON.stringify({ title: newTask }),
      });
      setNewTask("");
      setRefresh(!refresh);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center mt-30">
      <form
        onSubmit={addTask}
        className="flex justify-center items-center gap-4"
      >
        <input
          className="bg-blue-100 p-2 rounded-xl w-sm outline-0"
          type="text"
          placeholder="Enter the tasks"
          onChange={(e) => setNewTask(e.target.value)}
          value={newTask}
        />
        <button
          type="submit"
          className="bg-green-400 p-2 rounded-xl w-auto text-white font-bold hover:bg-green-700 cursor-pointer"
        >
          Add
        </button>
      </form>
      <div className="flex flex-col items-center gap-6 mt-20 min-w-5xl min-h-lvh shadow-md rounded-2xl bg-blue-100 p-10">
        <input
          type="text"
          placeholder="search"
          className="bg-white p-2 rounded-md"
          onChange={(e) => setSearch(e.target.value)}
          value={search}
        />
        {tasks.length === 0 && <p>No task found</p>}
        {tasks.map((task) => (
          <div key={task._id}>
            <TaskCard task={task} refresh={refresh} setRefresh={setRefresh} />
          </div>
        ))}
        <div className="flex gap-4 mt-5">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="bg-blue-500 px-4 py-2 rounded text-white"
          >
            Prev
          </button>

          <span>
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="bg-blue-500 px-4 py-2 rounded text-white"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
