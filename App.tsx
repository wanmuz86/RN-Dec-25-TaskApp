/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import TaskDetails from './screens/TaskDetails';
import AddTaskScreen from './screens/AddTaskScreen';
import AddTaskFormikScreen from './screens/AddTaskFormikScreen';
const Stack = createStackNavigator();
function App() {
  const isDarkMode = useColorScheme() === 'dark';

  // this is where we declare the routes of our page in a stack
  // and default it to Home
  return (
   <NavigationContainer>
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomeScreen}/>
      <Stack.Screen name="AddTask" component={AddTaskScreen}/>
      <Stack.Screen name="TaskDetails" component={TaskDetails}/>
      <Stack.Screen name="AddTaskFormik" component={AddTaskFormikScreen}/>
    </Stack.Navigator>
   </NavigationContainer>
  );
}
export default App;
