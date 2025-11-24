import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
    name:'wishlist',
    initialState:[],
    reducers:{
        // add to wishlist and remove
        addToWishlist:(state,action)=>{
            state.push(action.payload)
        }
    }


})

export const {addToWishlist} = wishlistSlice.actions
export default wishlistSlice.reducer