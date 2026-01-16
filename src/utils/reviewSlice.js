import { createSlice } from "@reduxjs/toolkit";

const reviewSlice=createSlice({
  name:"reviews",
  initialState:{
    reviews:[]
  },
  reducers:{
     getReview:(state,action)=>{
        state.reviews=action.payload;
     }
  }
})
export const{getReview}=reviewSlice.actions
export default reviewSlice.reducer