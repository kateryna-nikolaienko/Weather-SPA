'use client';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@/lib/store';

type Props = {
  children: React.ReactNode;
};

/**
 * StoreProvider component
 * -----------------------
 *
 * This component wraps the entire application with the Redux store and persistence layer.
 *
 * - **Provider** gives access to the Redux store across the app.
 * - **PersistGate** delays rendering of the UI until persisted state has been rehydrated.
 * - Ensures global state management and data persistence between sessions.
 *
 * Typically used in the app's root layout to make the store available everywhere.
 */

export default function StoreProvider({ children }: Props) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
