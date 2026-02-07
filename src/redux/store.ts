/*
import { configureStore } from '@reduxjs/toolkit'
import ShofyReducer from "./ShofySlice";

import { persistStore, persistReducer,webStorage } from 'redux-persist'
import createWebStorage from 'redux-persist/es/storage/createWebStorage'


export const createPersistStor = ():webStorage =>{
  const isServer = typeof window === "undefined"; 
  if(isServer){
    return{
      getItem(){
        return Promise.resolve(null)
      },
      setItem(){
        return Promise.resolve()
      },
      removeItem(){
        return Promise.resolve()
      },
      
    }
  }
  return createWebStorage("local")
}

const storage = typeof window !== "undefined" ? createWebStorage("local"):createPersistStor()



 const persistConfig = {
  key: 'root',
  version:1,
  storage,
}
const persistedReducer = persistReducer(persistConfig, ShofyReducer)
 

export const store =  configureStore({
  reducer: {
    shofy:persistedReducer,
  }
})
export let persistor = persistStore(store);
*/
import { configureStore } from "@reduxjs/toolkit";
import ShofyReducer from "./ShofySlice";

import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import createWebStorage from "redux-persist/lib/storage/createWebStorage";

// SSR safe storage
const createNoopStorage = () => {
  return {
    getItem() {
      return Promise.resolve(null);
    },
    setItem() {
      return Promise.resolve();
    },
    removeItem() {
      return Promise.resolve();
    },
  };
};

const storage =
  typeof window !== "undefined"
    ? createWebStorage("local")
    : createNoopStorage();

const persistConfig = {
  key: "root",
  version: 1,
  storage,
};

const persistedReducer = persistReducer(persistConfig, ShofyReducer);

export const store = configureStore({
  reducer: {
    shofy: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

// types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;