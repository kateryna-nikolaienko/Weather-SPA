import WeatherList from '@/components/WeatherList/WeatherList';
import { store } from '@/lib/store';
import { fireEvent, render, screen } from '@testing-library/react';
import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from '@/lib/features/weather/weatherSlice';
import { Provider } from 'react-redux';
import { mockWeatherList, mockWeatherListForCloseButton } from '../tests/mocks/weatherData';

describe('WeatherList Component', () => {
  it('shows no data message if list is empty', () => {
    render(
      <Provider store={store}>
        <WeatherList />
      </Provider>
    );

    const noDataMessage = screen.getByTestId('no-weather-data');
    expect(noDataMessage).toBeInTheDocument();
  });

  it('shows list of cards', () => {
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

    render(
      <Provider store={mockStore}>
        <WeatherList />
      </Provider>
    );

    const cards = screen.getAllByTestId('weather-card');
    expect(cards).toHaveLength(3);

    mockWeatherList.forEach((weather) => {
      expect(
        screen.getByText(new RegExp(`${weather.name}, ${weather.sys.country}`))
      ).toBeInTheDocument();
    });
  });

  it('closes card when Close button clicked', () => {
    const mockStore = configureStore({
      reducer: {
        weather: weatherReducer,
      },
      preloadedState: {
        weather: {
          data: mockWeatherListForCloseButton,
          status: 'succeeded',
          error: '',
        },
      } as const,
    });

    render(
      <Provider store={mockStore}>
        <WeatherList />
      </Provider>
    );

    const closeButtons = screen.getAllByTestId('close-button');
    fireEvent.click(closeButtons[0]);

    expect(
      screen.queryByText(
        new RegExp(
          `${mockWeatherListForCloseButton[0].name}, ${mockWeatherListForCloseButton[0].sys.country}`
        )
      )
    ).not.toBeInTheDocument();
  });
});
