import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Container from "../Components/Container";
import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";

const EditProfile = () => {
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    diet: user?.diet?.join(", ") || "",
    allergies: user?.allergies?.join(", ") || "",
    skillLevel: user?.skillLevel || "beginner",
    includeIngredients: user?.includeIngredients?.join(", ") || "",
    excludeIngredients: user?.excludeIngredients?.join(", ") || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    const updatedProfile = {
      diet: formData.diet.split(",").map((i) => i.trim()),
      allergies: formData.allergies.split(",").map((i) => i.trim()),
      skillLevel: formData.skillLevel,
      includeIngredients: formData.includeIngredients
        .split(",")
        .map((i) => i.trim()),
      excludeIngredients: formData.excludeIngredients
        .split(",")
        .map((i) => i.trim()),
    };
    try {
      const res = await axios.post(BASE_URL + "user/edit", updatedProfile, {
        withCredentials: true,
      });
      dispatch(addUser(res.data.data));
      return navigate("/profile");
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <Container>
      <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-2xl font-semibold mb-6 text-gray-900">
          Edit Profile
        </h2>

        {/* Diet */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Diet
          </label>
          <input
            type="text"
            name="diet"
            value={formData.diet}
            onChange={handleChange}
            placeholder="veg, keto, vegan"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          />
        </div>

        {/* Allergies */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Allergies
          </label>
          <input
            type="text"
            name="allergies"
            value={formData.allergies}
            onChange={handleChange}
            placeholder="peanut, milk"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          />
        </div>

        {/* Skill Level */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Skill Level
          </label>
          <select
            name="skillLevel"
            value={formData.skillLevel}
            onChange={handleChange}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        {/* Include Ingredients */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Include Ingredients
          </label>
          <input
            type="text"
            name="includeIngredients"
            value={formData.includeIngredients}
            onChange={handleChange}
            placeholder="chicken, onion"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          />
        </div>

        {/* Exclude Ingredients */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Exclude Ingredients
          </label>
          <input
            type="text"
            name="excludeIngredients"
            value={formData.excludeIngredients}
            onChange={handleChange}
            placeholder="garlic"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full py-3 bg-gray-200 text-gray-800 rounded-md font-medium hover:bg-gray-300 transition"
        >
          Save Changes
        </button>
      </div>
    </Container>
  );
};

export default EditProfile;
