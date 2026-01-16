import React, { useEffect, useState } from "react";
import Container from "../Components/Container";
import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { useDispatch, useSelector } from "react-redux";
import { addRecipe, removeRecipe } from "../utils/recipeSlice";
import RecipeCard from "../Components/RecipeCard";
const Search = () => {
  const dispatch = useDispatch();
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const { recipe } = useSelector((state) => state.recipe);
  const [filters, setfilters] = useState({
    query: "",
    cuisine: "",
    mealType: "",
    maxTime: "",
    includeIngredients: "",
    excludeIngredients: "",
    addRecipeNutrition: false,
  });
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setfilters((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  const handleSearch = async () => {
    try {
      setHasSearched(true);
      setLoading(true);
      const res = await axios.get(BASE_URL + "recipe/search", {
        params: filters,
        withCredentials: true,
      });
      dispatch(addRecipe(res.data.data?.results));
    } catch (error) {
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    dispatch(removeRecipe());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Container>
      {/* Compact Filter Bar */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
          {/* Dish */}
          <div>
            <label className="text-xs text-gray-600">Dish</label>
            <input
              type="text"
              name="query"
              value={filters.query}
              onChange={handleChange}
              placeholder="Pasta"
              className="w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-gray-900 focus:outline-none"
            />
          </div>

          {/* Cuisine */}
          <div>
            <label className="text-xs text-gray-600">Cuisine</label>
            <select
              name="cuisine"
              value={filters.cuisine}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-gray-900 focus:outline-none"
            >
              <option value="">Any</option>
              <option value="indian">Indian</option>
              <option value="italian">Italian</option>
              <option value="chinese">Chinese</option>
            </select>
          </div>

          {/* Meal */}
          <div>
            <label className="text-xs text-gray-600">Meal</label>
            <select
              name="mealType"
              value={filters.mealType}
              onChange={handleChange}
              className="w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-gray-900 focus:outline-none"
            >
              <option value="">Any</option>
              <option value="breakfast">Breakfast</option>
              <option value="main course">main course</option>
              <option value="dessert">Dessert</option>
              <option value="snack">snack</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-600">Include Items</label>
            <input
              type="text"
              name="includeIngredients"
              value={filters.includeIngredients}
              onChange={handleChange}
              placeholder="tomato,onion"
              className="w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-gray-900 focus:outline-none"
            />
          </div>

          {/* Exclude Ingredients */}
          <div>
            <label className="text-xs text-gray-600">Exclude Items</label>
            <input
              type="text"
              name="excludeIngredients"
              value={filters.excludeIngredients}
              onChange={handleChange}
              placeholder="garlic,egg"
              className="w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-gray-900 focus:outline-none"
            />
          </div>

          {/* Time */}
          <div>
            <label className="text-xs text-gray-600">Max Time</label>
            <input
              type="number"
              name="maxTime"
              value={filters.maxTime}
              onChange={handleChange}
              placeholder="30"
              className="w-full rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-gray-900 focus:outline-none"
            />
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="h-[34px] bg-gray-200 text-gray-800 rounded-md text-sm font-medium hover:bg-gray-300 transition"
          >
            Search
          </button>
        </div>

        {/* Nutrition Toggle */}
        <div className="mt-2 flex items-center gap-2">
          <input
            type="checkbox"
            name="addRecipeNutrition"
            checked={filters.addRecipeNutrition}
            onChange={handleChange}
            className="h-3.5 w-3.5 accent-gray-800"
          />
          <span className="text-xs text-gray-700">Include nutrition info</span>
        </div>
      </div>

      {/* recipe card rendering */}

      {hasSearched && recipe.length === 0 && (
        <p className="text-center text-gray-500 text-sm">Loading Recipe</p>
      )}
      {!loading && hasSearched && (
        <p className="text-center text-gray-500 text-sm">No Recipe Found!</p>
      )}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center">
        {recipe?.map((reci) => (
          <RecipeCard key={reci.id} recipe={reci} />
        ))}
      </div>
    </Container>
  );
};

export default Search;
