import React from 'react';
import {Pressable, StyleProp, ViewStyle} from 'react-native';

interface ButtonProps {
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  children: React.ReactNode;
}

export const Button = ({
  onPress,
  style,
  testID,
  children,
}: ButtonProps): React.JSX.Element => (
  <Pressable testID={testID} style={style} onPress={onPress}>
    {children}
  </Pressable>
);
