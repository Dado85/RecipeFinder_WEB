import React from "react";
import { useSelector } from "react-redux";
import Container from "../Components/Container";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const { user } = useSelector((state) => state.user);

  const navigate = useNavigate();

  return (
    <Container>
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-center mb-6">Profile</h2>

        <div className="mb-4">
          <span className="font-medium">Name:</span> {user.name || "N/A"}
        </div>

        <div className="mb-4">
          <span className="font-medium">Diet:</span>{" "}
          {user.diet?.join(", ") || "N/A"}
        </div>

        <div className="mb-4">
          <span className="font-medium">Allergies:</span>{" "}
          {user.allergies?.join(", ") || "N/A"}
        </div>

        <div className="mb-4">
          <span className="font-medium">Skill Level:</span>{" "}
          {user.skillLevel || "N/A"}
        </div>

        <div className="mb-4">
          <span className="font-medium">Include Ingredients:</span>{" "}
          {user.includeIngredients?.join(", ") || "N/A"}
        </div>

        <div className="mb-4">
          <span className="font-medium">Exclude Ingredients:</span>{" "}
          {user.excludeIngredients?.join(", ") || "N/A"}
        </div>
        <div className="mb-4 text-center flex gap-2">
          <button
            className="px-4 py-3 bg-gray-900 hover:bg-gray-500 text-slate-100 font-medium rounded-md transition-all duration-200 cursor-pointer"
            onClick={() => navigate("/edit-preferences")}
          >
            Edit Preferences
          </button>
          <button
            className="px-4 py-3 bg-gray-900 hover:bg-gray-500 text-slate-100 font-medium rounded-md transition-all duration-200 cursor-pointer"
            onClick={() => navigate("/search")}
          >
            Search Recipe
          </button>
        </div>
      </div>
    </Container>
  );
};

export default Profile;
