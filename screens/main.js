
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image,ImageBackground } from 'react-native';
import ButtonC from '../components/button';
import TextC from '../components/text';
import ImageButton from '../components/imgButton';
import { doc, getDoc } from 'firebase/firestore';
import { app } from '../firebase/firebase-config';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';





export default function Home({ route }) {
  const { user } = route.params || {};
  const [userName, setUserName] = useState('');
  const navigation = useNavigation();

  useEffect(() => {
    const fetchUserName = async () => {
      if (!user || !user.uid) {
        console.log('No se encontró el usuario.');
        return;
      }

      try {
        const db = getFirestore(app);
        const userDocRef = doc(db, 'usuarios', user.uid);
        console.log('Referencia del documento:', userDocRef);
      
        const userSnap = await getDoc(userDocRef);
        console.log('Snapshot del documento:', userSnap.exists(), userSnap.data());
      
        if (userSnap.exists()) {
          const userData = userSnap.data();
          console.log('Datos del usuario:', userData);
          setUserName(userData.nombre || 'invitado');
        } else {
          console.log('No se encontró el documento en Firestore.');
        }
      } catch (error) {
        console.error('Error al recuperar datos:', error);
      }
      
    };

    fetchUserName();
  }, [user]);

      
  return (
    
    <SafeAreaProvider>
        <ImageBackground
          source={require('../images/fondo.png')}
          style={styles.image}
        >
        <View style={styles.containerTop}>
          <TextC variant='topText'>CHAMBA</TextC>
          <TextC variant='topText'>Menú</TextC>
          <TextC variant='topText'>Bienvenido {userName || 'invitado'}</TextC>         
       <View style={styles.container}>
            
            <View style={styles.containerList}>
             <ImageButton
              onPress={() => navigation.navigate('Task')}
              source={require('../images/task.png')}
              imageStyle={styles.Image}
              text = "Tareas" />
            </View>

            <View style={styles.containerList}>
             <ImageButton
              onPress={() => navigation.navigate('Login')}
              source={require('../images/task.png')}
              imageStyle={styles.Image}
              text = "Tareas" />
            </View>

            <View style={styles.containerList}>
             <ImageButton
              onPress={() => navigation.navigate('proyect')}
              source={require('../images/task.png')}
              imageStyle={styles.Image}
              text = "Tareas" />
            </View>

          </View>
          
        </View>
      </ImageBackground>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 2,
    justifyContent: 'flex-start',
    alignItems: 'baseline',
    flexDirection: 'row', 
    flexWrap: 'wrap',  
    padding: 10,
  },
  containerTop: {
    marginTop:30,
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: 20,

  },
  image: {
    width: '100%',
    height: '100%',
    marginBottom: 20,
    borderRadius: 10,
  },
  text: {
    marginVertical: 10,
    fontSize: 16,
    color: '#333',
  },
  button: {
    marginTop: 15,
    padding: 10,
    backgroundColor: '#007bff',
    borderRadius: 5,
    width: '100%',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  containerList: {
    flex: 2,
    justifyContent: 'flex-start',
    alignItems: 'baseline',
    flexDirection: 'row', 
    flexWrap: 'wrap',  
    padding: 10,
    marginTop:10,
    marginRight:10
  },
});
