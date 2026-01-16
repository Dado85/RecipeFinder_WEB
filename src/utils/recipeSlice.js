import { createSlice } from "@reduxjs/toolkit";

const recipeSlice=createSlice({
  name:"recipe",
  initialState:{
    recipe:[]
  },
  reducers:{
  addRecipe:(state,action)=>{
    state.recipe=action.payload
  },
  removeRecipe:(state)=>{
    state.recipe=[];
  }
}
})
export const{addRecipe,removeRecipe}=recipeSlice.actions;
export default recipeSlice.reducer;