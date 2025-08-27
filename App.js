import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import SelectCarScreen from './screens/SelectCarScreen';
import SimulatorScreen from './screens/SimulatorScreen';
import ResultScreen from './screens/ResultScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SelectCar"
          component={SelectCarScreen}
          options={{ title: 'Escolher Automóvel' }}
        />
        <Stack.Screen
          name="Simulator"
          component={SimulatorScreen}
          options={{ title: 'Simulador' }}
        />
        <Stack.Screen
          name="Result"
          component={ResultScreen}
          options={{ title: 'Resultado' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}