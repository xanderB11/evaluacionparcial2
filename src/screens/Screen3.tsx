import React from 'react'
import { View, Image } from 'react-native'
import { styles } from '../theme/appTheme'

export const Screen3 = () => {

  return (
    <View style={styles.imagen}>
      <Image
        source={{ uri: 'https://i.postimg.cc/X7sTxFZ2/heladeria_final.png' }}
        style={{ width: 300, height: 300 }}
      />
    </View>
  )
}