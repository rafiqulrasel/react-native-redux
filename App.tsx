/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

// import { NewAppScreen } from '@react-native/new-app-screen';

import { NavigationContainer } from '@react-navigation/native';
import TabNavigator from './src/navigation/mainNavigation';
import { Provider } from 'react-redux';
import store from './src/store/store.ts';

function App() {
  return (
    <Provider store={store}>
    <NavigationContainer>
      <TabNavigator />
    </NavigationContainer>
    </Provider>
  );
}

export default App;
