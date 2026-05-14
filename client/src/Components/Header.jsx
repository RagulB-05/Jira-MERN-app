import { useSelector, useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { removeUser } from "../store/userSlice";
export const Header = () => {
  const user = useSelector((state) => state.userState.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const logout = () => {
    localStorage.removeItem("user");
    dispatch(removeUser());
    navigate("/login");
  };
  return (
    <div className="flex justify-center ">
      <nav className=" flex m-0 justify-between p-5 font-bold bg-blue-100 fixed min-w-6xl rounded-b-2xl shadow-md">
        <div className="flex gap-3">
          <img
            className="w-10 -10"
            src="https://tse2.mm.bing.net/th/id/OIP.QrkdgkELRpR1wUZfu-TGuwAAAA?pid=ImgDet&w=202&h=202&c=7&dpr=1,3&o=7&rm=3"
            alt="logo"
          />
          <span className="text-2xl">Jira</span>
        </div>
        {user ? (
          <div className="flex gap-8">
            <button
              onClick={logout}
              className="bg-gray-50 p-2 rounded-sm cursor-pointer hover:bg-gray-400"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-8">
            <NavLink
              to="/register"
              className="bg-gray-50 p-2 rounded-sm cursor-pointer hover:bg-gray-400"
            >
              Register
            </NavLink>
            <NavLink
              to="/login"
              className="bg-gray-50 p-2 rounded-sm cursor-pointer hover:bg-gray-400"
            >
              Login
            </NavLink>
          </div>
        )}
      </nav>
    </div>
  );
};
