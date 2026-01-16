import React from "react";
import Container from "../Components/Container";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Home = () => {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);
  const handleClick = () => {
    if (user) {
      return navigate("/search");
    }
    return navigate("/auth");
  };
  return (
    <Container>
      <div className="flex flex-col items-center justify-center text-center mt-20">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Welcome to Recipe Finder
        </h1>
        <p className="text-gray-600 max-w-md mb-6">
          Discover delicious recipes from around the world. Search by
          ingredients, cuisine, or meal type and find the perfect dish to cook
          today!
        </p>
        <button
          className="bg-gray-900 text-white px-6 py-2 rounded hover:bg-gray-800 transition"
          onClick={handleClick}
        >
          Get Started
        </button>
      </div>
    </Container>
  );
};

export default Home;
