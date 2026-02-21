import React from 'react'
import { View, Image } from 'react-native'
import { styles } from '../theme/appTheme'

export const Screen2 = () => {

  return (
    <View style={styles.imagen}>
      <Image
        source={{ uri: 'https://i.postimg.cc/ncVzS6kN/logotipo_detallado.png' }}
        style={{ width: 300, height: 300 }}
      />
    </View>
  )
}