import React, { useState } from 'react'
import { View, Text } from 'react-native'
import { InputComponent } from '../components/InputComponents'
import { ButtonComponents } from '../components/ButtonComponents'
import { styles } from '../theme/appTheme'

export const Screen4 = () => {

  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [resultado, setResultado] = useState('')

  const comparar = () => {
    if (Number(num1) >= Number(num2)) {
      setResultado('Es mayor o igual')
    } else {
      setResultado('No es mayor o igual')
    }
  }

  return (
    <View style={styles.container}>
      <InputComponent numero={num1} onChangeText={setNum1} />
      <InputComponent numero={num2} onChangeText={setNum2} />
      <ButtonComponents title=">=" onPress={comparar} />
      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  )
}