import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ImageBackground, Alert } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { getFirestore, doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { app } from '../firebase/firebase-config';
import ButtonC from '../components/button';
import TextC from '../components/text';
import TextInputC from '../components/textInput';

export default function TaskDetail({ route, navigation }) {
  const { taskId } = route.params;
  const [nombre, setNombre] = useState('');
  const [fecha, setFecha] = useState('');
  const [detalle, setDetalle] = useState('');
  const [estado, setEstado] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const db = getFirestore(app);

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

  useEffect(() => {
    loadTaskDetails();
  }, [taskId]);

  const loadTaskDetails = async () => {
    try {
      const taskDoc = await getDoc(doc(db, 'Tareas', taskId));
      if (taskDoc.exists()) {
        const taskData = taskDoc.data();
        setNombre(taskData.nombre);
        setFecha(taskData.fecha);
        setDetalle(taskData.detalle);
        setEstado(taskData.estado);
      }
    } catch (error) {
      console.error('Error al cargar los detalles de la tarea:', error);
      alert('Error al cargar los detalles');
    }
  };

  const handleUpdate = async () => {
    try {
      const taskRef = doc(db, 'Tareas', taskId);
      await updateDoc(taskRef, {
        nombre,
        fecha,
        detalle,
        estado
      });
      alert('¡Tarea actualizada con éxito!');
      setIsEditing(false);
    } catch (error) {
      console.error('Error al actualizar la tarea:', error);
      alert('Error al actualizar la tarea');
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Estás seguro de que deseas eliminar esta tarea?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'Tareas', taskId));
              alert('Tarea eliminada con éxito');
              navigation.goBack();
            } catch (error) {
              console.error('Error al eliminar la tarea:', error);
              alert('Error al eliminar la tarea');
            }
          },
        },
      ]
    );
  };

  const handleToggleComplete = async () => {
    try {
      const taskRef = doc(db, 'Tareas', taskId);
      const newEstado = estado === 'Pendiente' ? 'Completada' : 'Pendiente';
      await updateDoc(taskRef, {
        estado: newEstado
      });
      setEstado(newEstado);
      alert(`Tarea marcada como ${newEstado}`);
    } catch (error) {
      console.error('Error al actualizar el estado:', error);
      alert('Error al actualizar el estado');
    }
  };

  return (
    <SafeAreaProvider>
      <ImageBackground
        source={require('../images/fondo.png')}
        style={styles.image}
      >
        <View style={styles.containerTop}>
          <TextC variant='topText'>Detalles de la Tarea</TextC>

          <View style={styles.container}>
            {isEditing ? (
              <>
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
                  title="Guardar Cambios"
                  onPress={handleUpdate}
                />
                <ButtonC
                  title="Cancelar"
                  onPress={() => {
                    setIsEditing(false);
                    loadTaskDetails();
                  }}
                />
              </>
            ) : (
              <>
                <View style={styles.detailsContainer}>
                  <TextC variant="title" style={styles.detailTitle}>Nombre:</TextC>
                  <TextC variant="body" style={styles.detailText}>{nombre}</TextC>

                  <TextC variant="title" style={styles.detailTitle}>Fecha:</TextC>
                  <TextC variant="body" style={styles.detailText}>{fecha}</TextC>

                  <TextC variant="title" style={styles.detailTitle}>Descripción:</TextC>
                  <TextC variant="body" style={styles.detailText}>{detalle}</TextC>

                  <TextC variant="title" style={styles.detailTitle}>Estado:</TextC>
                  <TextC 
                    variant="body" 
                    style={[
                      styles.detailText, 
                      { color: estado === 'Pendiente' ? '#000000' : '#666' }
                    ]}
                  >
                    {estado}
                  </TextC>
                </View>

                <View style={styles.buttonContainer}>
                  <ButtonC
                    title={estado === 'Pendiente' ? "Marcar como Completada" : "Marcar como Pendiente"}
                    onPress={handleToggleComplete}
                  />
                  <ButtonC
                    title="Editar"
                    onPress={() => setIsEditing(true)}
                  />
                  <ButtonC
                    title="Eliminar"
                    onPress={handleDelete}
                  />
                </View>
              </>
            )}
          </View>
        </View>
      </ImageBackground>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  containerTop: {
    marginTop: 30,
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    flex: 1,
    width: '100%',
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
  detailsContainer: {
    backgroundColor: '#d79ef7',
    padding: 20,
    borderRadius: 10,
    width: '100%',
    marginBottom: 20,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1d0730',
    marginTop: 10,
  },
  detailText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  buttonContainer: {
    width: '100%',
    gap: 10,
  }
});