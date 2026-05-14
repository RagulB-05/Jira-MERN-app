import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const baseURL = import.meta.env.VITE_BASE_URL;
  const navigate = useNavigate();
  const register = async (e) => {
    e.preventDefault();
    try {
      await fetch(`${baseURL}/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });
      setName("");
      setEmail("");
      setPassword("");
      navigate("/login");
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="flex flex-col justify-center items-center">
      <form
        onSubmit={register}
        className=" flex flex-col gap-3 bg-blue-100 justify-center items-center mt-40 p-10 shadow-md rounded-xl"
      >
        <input
          className="bg-white rounded-xl p-2 outline-0"
          type="text"
          placeholder="name"
          onChange={(e) => setName(e.target.value)}
          value={name}
          required
        />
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
          Register
        </button>
      </form>
      <p className="mt-10">
        Already have an account?{" "}
        <Link className="text-blue-600 hover:text-blue-800" to="/login">
          Login
        </Link>
      </p>
    </div>
  );
};
