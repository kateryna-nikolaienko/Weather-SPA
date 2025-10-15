import { render, screen, fireEvent } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from '@/lib/features/weather/weatherSlice';
import { Provider } from 'react-redux';
import { mockWeatherList } from '../tests/mocks/weatherData';
import WeatherCard from '@/components/WeatherCard/WeatherCard';

const mockDispatch = jest.fn();

jest.mock('../src/lib/hooks.ts', () => ({
  useAppDispatch: () => mockDispatch,
}));

describe('WeatherCard Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockStore = configureStore({
    reducer: {
      weather: weatherReducer,
    },
    preloadedState: {
      weather: {
        data: mockWeatherList,
        status: 'succeeded',
        error: '',
      },
    } as const,
  });

  it('renders the weather card', () => {
    render(
      <Provider store={mockStore}>
        <WeatherCard weather={mockWeatherList[0]} />
      </Provider>
    );

    const weatherCards = screen.getAllByTestId('weather-card');

    expect(weatherCards).toHaveLength(1);
  });

  it('flips the card when clicked', () => {
    render(
      <Provider store={mockStore}>
        <WeatherCard weather={mockWeatherList[0]} />
      </Provider>
    );

    const card = screen.getByTestId('weather-card');
    fireEvent.click(card);

    expect(card.className).toMatch(/card__flipped/);
  });

  it('updates weather information when Update button clicked', () => {
    render(
      <Provider store={mockStore}>
        <WeatherCard weather={mockWeatherList[0]} />
      </Provider>
    );

    const updateButtons = screen.getAllByTestId('update-button');
    expect(updateButtons).toHaveLength(2);
    fireEvent.click(updateButtons[0]);
    expect(mockDispatch).toHaveBeenCalled();
    expect(mockDispatch.mock.calls[0][0]).toBeInstanceOf(Function);
  });
});
