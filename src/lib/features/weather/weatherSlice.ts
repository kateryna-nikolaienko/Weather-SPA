import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { WeatherCardType } from '@/lib/types/WeatherCardType';

interface WeatherState {
  data: WeatherCardType[] | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: WeatherState = {
  data: null,
  status: 'idle',
  error: null,
};

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;

export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city: string, { rejectWithValue }) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=en`
      );

      if (!res.ok) {
        return rejectWithValue('City is not found');
      }

      const data = await res.json();
      return data;
    } catch (error: unknown) {
      return rejectWithValue(
        error instanceof Error ? error.message : String(error) || 'Unknown error'
      );
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    clearWeather(state) {
      state.data = null;
      state.status = 'idle';
      state.error = null;
    },
    removeCity(state, action) {
      if (!state.data) {
        return;
      }

      state.data = state.data.filter((item) => item.name !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.status = 'succeeded';

        if (!state.data) {
          state.data = [];
        }

        const exists = state.data.some((item) => item.name === action.payload.name);
        if (!exists) {
          state.data.unshift(action.payload);
        } else {
          const index = state.data.findIndex((item) => item.id === action.payload.id);
          state.data[index] = action.payload;
        }
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export const { clearWeather, removeCity } = weatherSlice.actions;
export default weatherSlice.reducer;
