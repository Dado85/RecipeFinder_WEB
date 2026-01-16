import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice"
import recipeReducer from "./recipeSlice"
import reviewReducer from "./reviewSlice"

const appStore=configureStore({
   reducer:{
     user:userReducer,
     recipe:recipeReducer,
     reviews:reviewReducer
   }
})
export default appStore;