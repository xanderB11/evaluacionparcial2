import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { Screen1 } from '../screens/Screen1'
import { Screen2 } from '../screens/Screen2'
import { Screen3 } from '../screens/Screen3'
import { Screen4 } from '../screens/Screen4'
import { Screen5 } from '../screens/Screen5'

export type RootStackParams = {
  Screen1: undefined
  Screen2: undefined
  Screen3: undefined
  Screen4: undefined
  Screen5: undefined
}

const Stack = createNativeStackNavigator<RootStackParams>()

export const StackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Screen1"
      screenOptions={{ headerTitleAlign: 'center' }}
    >
      <Stack.Screen name="Screen1" component={Screen1} options={{ title: 'Inicio' }} />
      <Stack.Screen name="Screen2" component={Screen2} options={{ title: 'Imagen 1' }} />
      <Stack.Screen name="Screen3" component={Screen3} options={{ title: 'Imagen 2' }} />
      <Stack.Screen name="Screen4" component={Screen4} options={{ title: 'Mayor o Igual' }} />
      <Stack.Screen name="Screen5" component={Screen5} options={{ title: 'Menor o Igual' }} />
    </Stack.Navigator>
  )
}