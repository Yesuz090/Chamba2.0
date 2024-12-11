import React from 'react';
import { Text, StyleSheet } from 'react-native';

export default function TextC({ children, style, variant, ...props }) {
  let textStyle;
  switch (variant) {
    case 'title':
      textStyle = styles.title; // Corregido de "tittle" a "title"
      break;
    case 'topText':
      textStyle = styles.topText;
      break;
    default:
      textStyle = styles.text;
      break;
  }

  return <Text style={[textStyle, style]} {...props}>{children}</Text>;
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    color: '#333',
  },
  title: { // Corregido aquí
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  topText: {
    justifyContent: 'flex-start',
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    color: '000'
  }
});
