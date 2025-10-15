/**
 * Redux store configuration
 * --------------------------
 *
 * This file sets up the Redux store for the application, including:
 * - Combining reducers (currently only weatherReducer with persistence)
 * - Creating the persistor to handle persisted state in localStorage
 *
 */

import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import weatherReducer from './features/weather/weatherSlice';

// Persist configuration for weather slice
const weatherPersistConfig = {
  key: 'weather',
  storage,
  blacklist: ['status', 'error'],
};

// Wrap weatherReducer with persistence
const persistedReducer = persistReducer(weatherPersistConfig, weatherReducer);

const rootReducer = combineReducers({
  weather: persistedReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

// Persistor instance for persisting store
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
