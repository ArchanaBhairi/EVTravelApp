import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from '../screens/LoginScreen';
import StationListScreen from '../screens/StationListScreen';
import TripPlannerScreen from '../screens/TripPlannerScreen';
import { colors } from '../styles/colors';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.primary,
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="StationList" 
          component={StationListScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="TripPlanner" 
          component={TripPlannerScreen}
          options={{ title: 'Trip Planner' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;