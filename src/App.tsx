import React from 'react';
import RootNavigator from './navigation/RootNavigator';
import {NetworkAlert} from './components/NetworkAlert';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <RootNavigator />
      <NetworkAlert />
    </SafeAreaProvider>
  );
}

export default App;
