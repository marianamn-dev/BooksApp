import React, { useEffect, useRef, useState } from 'react';
import { AppState, Modal, StyleSheet, Text, View } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { colors } from '../styles';
import { Button } from './Button';

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dialog: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 24,
    marginHorizontal: 32,
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.darkNavy,
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    color: colors.warmMid,
    textAlign: 'center',
  },
  closeButton: {
    marginTop: 16,
    backgroundColor: colors.darkBrown,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 6,
  },
  closeButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
});

export const NetworkAlert = (): React.JSX.Element => {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const dismissedRef = useRef(false);

  useEffect(() => {
    let isMounted = true;

    const updateConnectionState = (state: {
      isConnected: boolean | null;
      isInternetReachable: boolean | null;
    }) => {
      if (!isMounted) {
        return;
      }

      const isUnhealthy =
        state.isConnected === false || state.isInternetReachable === false;

      if (isUnhealthy) {
        if (dismissedRef.current) {
          return;
        }

        if (state.isConnected === false) {
        setMessage('Please check your internet connection and try again.');
        setVisible(true);
        } else {
          setMessage(
            'Your internet connection appears to be slow or unstable. Some features may not work properly.',
          );
          setVisible(true);
        }
      } else if (state.isConnected === true) {
        dismissedRef.current = false;
        setMessage('');
        setVisible(false);
      }
    };

    const unsubscribe = NetInfo.addEventListener(state => {
      updateConnectionState(state);
    });

    const checkConnection = () => {
      NetInfo.fetch().then(updateConnectionState);
    };

    checkConnection();
    const pollingInterval = setInterval(checkConnection, 5000);
    const appStateSubscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        checkConnection();
      }
    });

    return () => {
      isMounted = false;
      clearInterval(pollingInterval);
      appStateSubscription.remove();
      unsubscribe();
    };
  }, []);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <Text style={styles.title}>Internet Connection Issues</Text>
          <Text style={styles.message}>{message}</Text>

          <Button
            style={styles.closeButton}
            onPress={() => {
              dismissedRef.current = true;
              setVisible(false);
            }}>
            <Text style={styles.closeButtonText}>Close</Text>
          </Button>
        </View>
      </View>
    </Modal>
  );
};
