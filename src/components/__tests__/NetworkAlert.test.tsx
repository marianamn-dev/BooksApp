import React from 'react';
import {act, render, screen} from '@testing-library/react-native';
import {NetworkAlert} from '../NetworkAlert';

let networkListener:
  | ((state: {
      isConnected: boolean | null;
      isInternetReachable: boolean | null;
    }) => void)
  | undefined;

jest.mock('@react-native-community/netinfo', () => ({
  __esModule: true,
  default: {
    addEventListener: jest.fn(
      (
        listener: (state: {
          isConnected: boolean | null;
          isInternetReachable: boolean | null;
        }) => void,
      ) => {
        networkListener = listener;
        return jest.fn();
      },
    ),
    fetch: jest.fn(() =>
      Promise.resolve({
        isConnected: false,
        isInternetReachable: false,
      }),
    ),
  },
}));

describe('NetworkAlert', () => {
  it('shows when the Android network is disconnected and hides after reconnecting', async () => {
    render(<NetworkAlert />);

    await act(async () => {
      networkListener?.({
        isConnected: false,
        isInternetReachable: false,
      });
    });

    expect(
      screen.getByText('Please check your internet connection and try again.'),
    ).toBeTruthy();

    await act(async () => {
      networkListener?.({
        isConnected: true,
        isInternetReachable: true,
      });
    });

    expect(
      screen.queryByText('Please check your internet connection and try again.'),
    ).toBeNull();
  });
});
