import React from "react";
import Container from "./Container";
import { Link, useNavigate } from "react-router-dom";
const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();
  return (
    <Container>
      <Link
        className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
        onClick={() => navigate(`/recipe/${recipe.id}`)}
      >
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-48 object-cover"
        />

        <div className="p-4">
          <h2 className="font-semibold text-lg mb-2 line-clamp-2">
            {recipe.title}
          </h2>

          <p className="text-sm text-gray-600">
            ⏱ Ready in {recipe.readyInMinutes} minutes
          </p>
        </div>
      </Link>
    </Container>
  );
};

export default RecipeCard;
