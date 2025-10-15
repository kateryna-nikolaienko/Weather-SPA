import { render, screen, fireEvent } from '@testing-library/react';
import WeatherSearch from '@/components/WeatherSearch/WeatherSearch';
import { Provider } from 'react-redux';
import { store } from '@/lib/store';
import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from '@/lib/features/weather/weatherSlice';

describe('WeatherSearch Component', () => {
  it('renders input and button', () => {
    render(
      <Provider store={store}>
        <WeatherSearch />
      </Provider>
    );

    const input = screen.getByPlaceholderText(/search a place/i);
    const button = screen.getByRole('button');

    expect(input).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });

  it('updates input value on change', () => {
    render(
      <Provider store={store}>
        <WeatherSearch />
      </Provider>
    );

    const input = screen.getByPlaceholderText(/search a place/i);
    fireEvent.change(input, { target: { value: 'London' } });

    expect(input).toHaveValue('London');
  });

  it('shows error message when request status is failed', () => {
    const errorMessage = 'City is not found';

    const mockStore = configureStore({
      reducer: {
        weather: weatherReducer,
      },
      preloadedState: {
        weather: {
          data: null,
          status: 'failed',
          error: errorMessage,
        },
      } as const,
    });

    render(
      <Provider store={mockStore}>
        <WeatherSearch />
      </Provider>
    );

    expect(screen.getByText(errorMessage)).toBeInTheDocument();
  });
});
