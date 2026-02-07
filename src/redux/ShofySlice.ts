import {createSlice} from "@reduxjs/toolkit";
import {Product} from "../../type"
interface InitialState{
  cart:Product[],
  favorit:Product[],
  userInfo:unknown
}

const initialState:InitialState = {
  cart:[],
  favorit:[],
  userInfo:null
}
export const shofySlice = createSlice({
  name:"shofy",
  initialState,
  reducers:{
    addToCart:(state,action)=>{
      const existingProduct = state.cart.find(item => item.id === action.payload.id);
      if(existingProduct){
        existingProduct.quantity +=1;
      }else{
        state.cart.push({...action.payload,quantity:1})
      }
    },
    inCressProduct:(state,action)=>{
      const existingProduct = state.cart.find(item => item.id === action.payload);
      if(existingProduct){
        existingProduct.quantity +=1;
      }
    },
    diCressProduct:(state,action)=>{
      const existingProduct = state.cart.find(item => item.id === action.payload);
      if(existingProduct){
        existingProduct.quantity -=1;
    }
  },
    removeFromCart:(state,action)=>{
      state.cart = state.cart.filter((item)=> item.id !== action.payload);
    },
    resetCart:(state)=>{
      state.cart = [];
    },
    addToFavorit:(state,action)=>{
      const existingProduct = state.favorit.find(item => item.id === action.payload.id);
      if(existingProduct){
        state.favorit = state.favorit.filter((item)=> item.id !== action.payload.id)
      }else{
        state.favorit.push(action.payload)
      }
    },
    resetFavorit:(state)=>{
      state.favorit = []
    }
  }
})

export const {addToCart,inCressProduct,diCressProduct,removeFromCart,resetCart,addToFavorit,resetFavorit} = shofySlice.actions;
export default shofySlice.reducer;