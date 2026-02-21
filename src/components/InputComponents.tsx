import React from 'react'
import { TextInput, StyleSheet } from 'react-native'

interface Props {
  numero: string
  onChangeText: (text: string) => void
}

export const InputComponent = ({ numero, onChangeText }: Props) => {
  return (
    <TextInput
      style={styles.input}
      keyboardType="numeric"
      value={numero}
      onChangeText={onChangeText}
      placeholder="Ingrese un número"
    />
  )
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginVertical: 8
  }
})