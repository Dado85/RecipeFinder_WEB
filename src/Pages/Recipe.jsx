import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Container from "../Components/Container";
import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { getReview } from "../utils/reviewSlice";
import ReviewCard from "../Components/ReviewsCard";
const Recipe = () => {
  const { recipeId } = useParams();
  const dispatch = useDispatch();
  const { reviews } = useSelector((state) => state.reviews);
  const { recipe } = useSelector((state) => state.recipe);
  const singleRecipe = recipe.find((r) => r.id === Number(recipeId));
  const [review, setReview] = useState("");
  const [rating, setRating] = useState("");
  const postReviews = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        BASE_URL + "recipe/rating/" + recipeId,
        { rating, reviews: review },
        { withCredentials: true }
      );

      setRating("");
      setReview("");
      fetchReviews();
    } catch (error) {
      console.error(error.message);
    }
  };
  const fetchReviews = async () => {
    try {
      const res = await axios.get(BASE_URL + "recipe/reviews/" + recipeId, {
        withCredentials: true,
      });
      dispatch(getReview(res.data.data));
    } catch (error) {
      console.error(error.message);
    }
  };
  useEffect(() => {
    fetchReviews();
  }, []);
  if (!singleRecipe) {
    return (
      <div className="flex justify-center items-center h-[60vh] text-gray-500">
        Recipe not found
      </div>
    );
  }
  return (
    <Container>
      <div className="flex flex-col md:flex-row gap-6 max-w-5xl mx-auto py-6">
        {/* Left Side: Recipe Info */}
        <div className="md:w-2/3 bg-white p-4 rounded-xl shadow">
          <img
            src={singleRecipe.image}
            alt={singleRecipe.title}
            className="w-full h-[250px] object-cover rounded-lg"
          />

          <h1 className="mt-4 text-2xl font-semibold text-gray-900">
            {singleRecipe.title}
          </h1>

          <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
            <span>⏱ {singleRecipe.readyInMinutes} mins</span>
            <span>🍽 Servings: {singleRecipe.servings}</span>
            <span>❤️ Score: {Math.round(singleRecipe.spoonacularScore)}</span>
          </div>

          <div className="flex flex-wrap gap-2 mt-3 text-xs text-gray-700">
            {singleRecipe.vegan && (
              <span className="px-2 py-0.5 bg-green-300 rounded">Vegan</span>
            )}
            {singleRecipe.vegetarian && (
              <span className="px-2 py-0.5 bg-lime-300 rounded">
                Vegetarian
              </span>
            )}
            {singleRecipe.glutenFree && (
              <span className="px-2 py-0.5 bg-blue-300 rounded">
                Gluten Free
              </span>
            )}
            {singleRecipe.dairyFree && (
              <span className="px-2 py-0.5 bg-purple-100 rounded">
                Dairy Free
              </span>
            )}
          </div>

          <div
            className="mt-4 text-gray-700 text-sm leading-relaxed"
            dangerouslySetInnerHTML={{ __html: singleRecipe.summary }}
          />
        </div>

        {/* Right Side: Rating & Reviews */}
        <div className="md:w-1/3 bg-white p-4 rounded-xl shadow flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-gray-800">
            Add Your Review
          </h2>
          <form className="flex flex-col gap-3" onSubmit={postReviews}>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="border border-gray-300 px-2 py-1 rounded text-sm"
              required
            >
              <option value="">Select Rating</option>
              <option value="1">1 </option>
              <option value="2">2 </option>
              <option value="3">3 </option>
              <option value="4">4 </option>
              <option value="5">5 </option>
            </select>

            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Write your review..."
              className="border border-gray-300 px-2 py-1 rounded text-sm resize-none"
              rows={3}
              required
            />

            <button
              type="submit"
              className="bg-gray-800 text-white py-1.5 rounded hover:bg-gray-900 transition text-sm"
            >
              Submit
            </button>
          </form>

          {/* Reviews List */}
          <div className="mt-4">
            <h3 className="text-sm font-bold text-gray-700 mb-2">Reviews</h3>
            {reviews.length === 0 ? (
              <p className="text-gray-500 text-sm">No reviews yet.</p>
            ) : (
              reviews.map((rev) => <ReviewCard key={rev._id} review={rev} />)
            )}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Recipe;
