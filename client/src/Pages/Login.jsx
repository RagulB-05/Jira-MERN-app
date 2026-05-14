import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../store/userSlice";
import { Link } from "react-router-dom";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const baseURL = import.meta.env.VITE_BASE_URL;
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${baseURL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }
      localStorage.setItem("user", JSON.stringify(data));
      dispatch(addUser(data));
      setEmail("");
      setPassword("");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="flex flex-col justify-center items-center">
      <form
        onSubmit={login}
        className=" flex flex-col gap-3 bg-blue-100 justify-center items-center mt-40 p-10 shadow-md rounded-xl"
      >
        <input
          className="bg-white rounded-xl p-2 outline-0"
          type="email"
          placeholder="email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          required
        />
        <input
          className="bg-white rounded-xl p-2 outline-0"
          type="password"
          placeholder="password"
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          required
        />
        <button
          role="submite"
          className="bg-blue-400 p-2 w-50 rounded-xl mt-10 font-semibold text-white cursor-pointer hover:bg-blue-600"
        >
          Login
        </button>
      </form>
      <p className="mt-10">
        Don't have an account?{" "}
        <Link className="text-blue-600 hover:text-blue-800" to="/register">
          register
        </Link>
      </p>
    </div>
  );
};
