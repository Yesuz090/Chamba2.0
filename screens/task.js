import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ImageBackground, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { getFirestore, collection, getDocs, query, where } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { app } from '../firebase/firebase-config';
import TextC from '../components/text';
import { Feather } from '@expo/vector-icons';

export default function TasksList({ navigation }) {
  const [tasks, setTasks] = useState([]);
  const db = getFirestore(app);
  const auth = getAuth();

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

  const loadTasks = async () => {
    try {
      const user = auth.currentUser;
      if (user) {
        const tasksCollection = collection(db, 'Tareas');
        // Cambiamos para buscar por uid en lugar de email
        const tasksQuery = query(tasksCollection, where('usuario', '==', user.uid));
        const taskSnapshot = await getDocs(tasksQuery);
        
        if (taskSnapshot.empty) {
          console.log('No se encontraron tareas para el usuario:', user.uid);
        }
        
        const tasksList = taskSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setTasks(tasksList);
      } else {
        alert('No hay usuario conectado');
      }
    } catch (error) {
      console.error('Error al cargar las tareas:', error);
      alert('Error al cargar las tareas: ' + error.message);
    }
  };

  // Agregamos un efecto para recargar las tareas cuando la pantalla obtiene el foco
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadTasks();
    });

    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    loadTasks();
  }, []);

  const handleTaskPress = (task) => {
    navigation.navigate('Details', { taskId: task.id });
  };

  const renderTask = ({ item }) => (
    <TouchableOpacity 
      style={styles.taskItem}
      onPress={() => handleTaskPress(item)}
    >
      <View style={styles.taskContent}>
        <TextC variant="title" style={styles.taskTitle}>{item.nombre}</TextC>
        <TextC variant="body" style={styles.taskDate}>Fecha: {item.fecha}</TextC>
        <TextC variant="body" style={styles.taskDetails}>Detalle: {item.detalle}</TextC>
        <TextC 
          variant="body" 
          style={item.estado === "Pendiente" ? styles.taskDetailsPen : styles.taskDetails}>
          Estado: {item.estado}
        </TextC>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaProvider>
      <ImageBackground
        source={require('../images/fondo.png')}
        style={styles.image}
      >
        <View style={styles.containerTop}>
          <TextC variant='topText'>Mis Tareas</TextC>

          {tasks.length === 0 ? (
            <TextC variant="body" style={styles.noTasks}>
              No hay tareas disponibles
            </TextC>
          ) : (
            <FlatList
              data={tasks}
              renderItem={renderTask}
              keyExtractor={item => item.id}
              style={styles.taskList}
            />
          )}

          <TouchableOpacity 
            style={styles.floatingButton}
            onPress={() => navigation.navigate('AddTask')}
          >
            <Feather name="plus" size={24} color="white" />
          </TouchableOpacity>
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
  taskList: {
    width: '100%',
    marginTop: 20,
  },
  taskItem: {
    backgroundColor: '#bf59fa',
    borderRadius: 10,
    padding: 5,
    marginBottom: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  taskContent: {
    gap: 5,
    backgroundColor: "#d79ef7",
    padding: 10,
    borderRadius: 8
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1d0730',
  },
  taskDate: {
    fontSize: 14,
    color: '#666',
  },
  taskDetails: {
    fontSize: 14,
    color: '#666',
  },
  taskDetailsPen: {
    fontSize: 14,
    color: "#000000",
  },
  floatingButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: '#1d0730',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  noTasks: {
    marginTop: 20,
    fontSize: 16,
    color: '#666',
  }
});