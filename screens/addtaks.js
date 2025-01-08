import React, { useState, useEffect } from 'react';
import { getAuth } from 'firebase/auth';
import { View, StyleSheet, ImageBackground } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { app } from '../firebase/firebase-config';
import ButtonC from '../components/button';
import TextC from '../components/text';
import TextInputC from '../components/textInput';

export default function AddTask({ navigation }) {
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [detalle, setDetalle] = useState('');
  const [estado] = useState('Pendiente');
  const [usuario, setUsuario] = useState('');

  const db = getFirestore(app);
  const auth = getAuth(app);

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUsuario(user.uid);
    }
  }, [auth]);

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

  const handleCreateTask = async () => {
    if (!usuario) {
      alert('No se pudo obtener el usuario. Por favor, inténtalo de nuevo.');
      return;
    }

    try {
      await addDoc(collection(db, 'Tareas'), {
        nombre,
        fecha,
        detalle,
        estado,
        usuario,  // Se almacena el UID del usuario
        createdAt: new Date().toISOString()
      });

      alert('¡Tarea creada con éxito!');
      navigation.goBack();
    } catch (error) {
      console.error('Error al crear la tarea:', error);
      alert('Error al crear la tarea');
    }
  };

  return (
    <SafeAreaProvider>
      <ImageBackground
        source={require('../images/fondo.png')}
        style={styles.image}
      >
        <View style={styles.containerTop}>
          <TextC variant='topText'>Nueva Tarea</TextC>

          <View style={styles.container}>
            <TextC variant='title'>Crear Nueva Tarea</TextC>

            <TextInputC 
              style='input'
              placeholder="Nombre de la tarea"
              value={nombre}
              onChangeText={setNombre}
            />

            <TextInputC 
              style='input'
              placeholder="Fecha (DD/MM/YYYY)"
              value={fecha}
              onChangeText={setFecha}
            />

            <TextInputC 
              style='input'
              placeholder="Descripción"
              value={detalle}
              onChangeText={setDetalle}
            />

            <ButtonC
              title="Crear Tarea"
              onPress={handleCreateTask}
            />
          </View>
        </View>
      </ImageBackground>
    </SafeAreaProvider>
  );
}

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
