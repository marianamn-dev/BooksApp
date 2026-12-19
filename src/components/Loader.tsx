import React from 'react';
import {ActivityIndicator, StyleSheet} from 'react-native';
import {colors} from '../styles';
import {LoaderSize} from '../enums';

interface LoaderProps {
  size?: LoaderSize;
}

const styles = StyleSheet.create({
  loader: {
    marginVertical: 12,
  },
});

export const Loader = ({
  size = LoaderSize.Large,
}: LoaderProps): React.JSX.Element => (
  <ActivityIndicator
    testID="activity-indicator"
    style={styles.loader}
    size={size}
    color={colors.accent}
  />
);
