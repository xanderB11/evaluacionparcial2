import React from 'react'
import { View, Text } from 'react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParams } from '../navigator/StackNavigator'
import { ButtonComponents } from '../components/ButtonComponents'
import { styles } from '../theme/appTheme'

type Props = NativeStackScreenProps<RootStackParams, 'Screen1'>

export const Screen1 = ({ navigation }: Props) => {

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BIENVENIDO</Text>

      <ButtonComponents
        title="Imagen 1" onPress={() => navigation.navigate('Screen2')}/>
      <ButtonComponents title="Imagen 2" onPress={() => navigation.navigate('Screen3')}/>
      <ButtonComponents title=">=" onPress={() => navigation.navigate('Screen4')}/>
      <ButtonComponents title="<=" onPress={() => navigation.navigate('Screen5')}/>
    </View>
  )
}