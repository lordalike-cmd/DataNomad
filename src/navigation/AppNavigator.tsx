import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Routes } from './routes';
import HomeScreen from '../screens/HomeScreen';
import SurveyFormScreen from '../screens/SurveyFormScreen';
import ReportScreen from '../screens/ReportScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={Routes.Home}>
        <Stack.Screen name={Routes.Home} component={HomeScreen} options={{ title: 'ADA Home' }} />
        <Stack.Screen name={Routes.SurveyForm} component={SurveyFormScreen} options={{ title: 'New Survey' }} />
        <Stack.Screen name={Routes.Reports} component={ReportScreen} options={{ title: 'Reports' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;