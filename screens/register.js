import React, { useState } from 'react';
import { View, StyleSheet, ImageBackground } from 'react-native';
import ButtonC from '../components/button';
import TextC from '../components/text';
import TextInputC from '../components/textInput';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import { app } from '../firebase/firebase-config';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

export default function Register({ navigation }) {
  // Definir el estado para los campos de texto
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: 'CHAMBA',
      headerTitleStyle: styles.headerTitle,
      headerTitleAlign: 'center',
      headerStyle: {
        alignItems: 'center',
      },
    });
  }, [navigation]);

  const auth = getAuth(app);
  const db = getFirestore(app); // Acceder a Firestore

  const handleCreateAccount = () => { 
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Obtener el ID de usuario de Firebase
        const userId = userCredential.user.uid;

        // Guardar el nombre del usuario en Firestore
        setDoc(doc(db, 'usuarios', userId), {
          nombre: name // Guardar el nombre del usuario
        })
          .then(() => {
            console.log('Nombre de usuario guardado correctamente');
            alert('Cuenta creada con éxito!');
            navigation.navigate('Login');
          })
          .catch((error) => {
            console.error('Error al guardar el nombre de usuario:', error);
            alert('Error al guardar el nombre de usuario');
          });
      })
      .catch((err) => {
        alert(err.message);
      });
  };

  return (
    <SafeAreaProvider>
      <ImageBackground
        source={require('../images/fondo.png')}
        style={styles.image}
      >
        <View style={styles.containerTop}>
          <TextC variant='topText'>Registro</TextC>

          <View style={styles.container}>
            <TextC variant='title'>Crea tu cuenta en CHAMBA</TextC>

            <TextInputC 
              style='input'
              placeholder="Nombre completo" 
              value={name} 
              onChangeText={(text) => setName(text)} // Actualiza el valor del nombre correctamente
            />

            <TextInputC 
              style='input'
              placeholder="Correo electrónico" 
              value={email} 
              onChangeText={(text) => setEmail(text)} // Actualiza el valor del correo
            />

            <TextInputC 
              style='input'
              placeholder="Contraseña"
              value={password} 
              onChangeText={(text) => setPassword(text)} // Actualiza el valor de la contraseña
              secureTextEntry // Para ocultar la contraseña
            />

            <ButtonC
              title="Registrar"
              onPress={handleCreateAccount} // Llama a la función para crear la cuenta
            />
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
    marginTop: 30,
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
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
