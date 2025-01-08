import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import Login from '../screens/login';
import Home from '../screens/main';
import Register from '../screens/register'; // Asegúrate de importar correctamente el TabNavigator
import TasksList from '../screens/task';
import AddTask from '../screens/addtaks';
import TaskDetail from '../screens/details';


const Stack = createNativeStackNavigator();

export default function Navigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="Task" component={TasksList} />
        <Stack.Screen name="AddTask" component={AddTask} />
        <Stack.Screen name="Details" component={TaskDetail} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
