import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

export default function TextInputC({ style, ...props }) {
  return <TextInput style={[styles.input, style]} {...props} />;
}

const styles = StyleSheet.create({
  input: {

    borderWidth: 1,
    borderColor: '#1d0730',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    color: '#1d0730',
    height:40,
    width:250,
    marginTop:20
  },
});
