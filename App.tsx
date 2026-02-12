/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StyleSheet } from 'react-native-unistyles';
import { StatusBar, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function expensiveComputation() {
  // Simulate an expensive computation by blocking the thread for 10 seconds
  const startTime = Date.now();
  console.log('busy: ', Date.now());
  const start = Date.now()
  while (Date.now() - start < 10000) {
    // Busy wait
  }
  console.log('done: ', startTime, Date.now());
}


function App() {
  const isDarkMode = useColorScheme() === 'dark';

  expensiveComputation();

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={[styles.container, styles.dummyStyle(true)]}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({

  dummyStyle: (isEnabled: boolean) => {
    return {
      backgroundColor: isEnabled ? "red" : "blue",
    }
  },
  container: {
    flex: 1,
  },
});

export default App;
