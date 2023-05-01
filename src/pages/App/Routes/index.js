import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import Initial from '../Screens/Initial';
import Homesc from '../Screens/Homesc';

const Stack = createStackNavigator();

const AppNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name={'Inital'}
          component={Initial}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name={'Homesc'}
          component={Homesc}
          options={{headerShown: false}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigation;
