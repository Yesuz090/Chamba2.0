import React, { useState } from 'react';
import { View, StyleSheet, ImageBackground } from 'react-native';
import ButtonC from '../components/button';
import TextC from '../components/text';
import TextInputC from '../components/textInput';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function Login({ navigation }) {
  // Definir el estado para los campos de texto
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: 'CHAMBA',
      headerTitleStyle: styles.headerTitle,
      headerTitleAlign: 'center', // Añade esta línea
      headerStyle: {
        alignItems: 'center', // Añade esta línea
      },
    });
  }, [navigation]);

  return (
    <SafeAreaProvider>

      <ImageBackground
          source={require('../images/fondo.png')}
          style={styles.image}
        >

        <View style={styles.containerTop}>

          <TextC variant='topText'>Inicio de Session</TextC>

          <View style={styles.container}>

            <TextC variant='title'>Bienvenido a CHAMBA</TextC>

            <TextC style={styles.title}>Ingresa tus datos</TextC> 

            <TextInputC 
              style='input'
              placeholder="Username" 
              value={username} 
              onChangeText={setUsername} // Guardar el valor en el estado
            />

            <TextInputC 
              variant='input'
              placeholder="Password"
              value={password} 
              onChangeText={setPassword} // Guardar el valor en el estado
              secureTextEntry // Para ocultar la contraseña
            />

            <ButtonC
              title="Ingresar"
              onPress={() => navigation.navigate('Home')} />

            </View>

        </View>

      </ImageBackground>

    </SafeAreaProvider>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,

  },
  containerTop: {
    marginTop:30,
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,

  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center', // Centrar el texto
    marginBottom: 20, // Para agregar espacio entre el título y los demás elementos
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1d0730',
  },
  image: {
    width: '100%',
    height: '100%',
    marginBottom: 20,
    borderRadius: 10,
  },
  
});
