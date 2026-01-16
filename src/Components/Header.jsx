import React from "react";
import Container from "./Container";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { removeUser } from "../utils/userSlice";
import axios from "axios";
import { BASE_URL } from "../utils/constant";

const Header = () => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await axios.post(BASE_URL + "auth/logout", {}, { withCredentials: true });
      dispatch(removeUser());
      navigate("/auth");
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          <Link
            to="/"
            className="text-xl font-bold text-gray-900 tracking-tight"
          >
            RecipeFinder
          </Link>

          <ul className="flex items-center gap-6">
            <li className="text-lg font-medium text-gray-600 hover:text-gray-900 transition-colors">
              <Link to="/search">Search</Link>
            </li>
            <li className="text-lg font-medium text-gray-600 hover:text-gray-900 transition-colors">
              <Link to="/profile">Profile</Link>
            </li>

            {user?.name ? (
              <li>
                <div className="flex items-center gap-4">
                  <span className="text-gray-800 font-bold">{user.name}</span>

                  <button
                    onClick={handleLogout}
                    className="bg-gray-200 text-gray-800 px-3 py-1 rounded hover:bg-gray-300 transition text-lg"
                  >
                    Logout
                  </button>
                </div>
              </li>
            ) : (
              <li className="text-lg font-medium text-gray-600 hover:text-gray-900 transition-colors">
                <Link to="/auth">Signup</Link>
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
};

export default Header;
