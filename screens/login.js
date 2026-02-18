import React, { useState, useLayoutEffect } from "react";
import { View, StyleSheet, ImageBackground, Alert } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import ButtonC from "../components/button";
import TextC from "../components/text";
import TextInputC from "../components/textInput";

import { signInEmailPassword } from "../firebase/authService"; // <-- NUEVO

export default function Login({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: "CHAMBA",
      headerTitleStyle: styles.headerTitle,
      headerTitleAlign: "center",
      headerStyle: { alignItems: "center" },
    });
  }, [navigation]);

  const handlerSignIn = async () => {
    if (loading) return;
    if (!username.trim()) return Alert.alert("Error", "Ingresa tu correo.");
    if (!password) return Alert.alert("Error", "Ingresa tu contraseña.");
    try {
      setLoading(true);
      const user = await signInEmailPassword(username.trim(), password);
      Alert.alert("Éxito", "Logeado con éxito!");
      navigation.navigate("Task", { user });
    } catch (error) {
      Alert.alert("Error", error?.message ?? "No se pudo iniciar sesión.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaProvider>
      <ImageBackground source={require("../images/fondo.png")} style={styles.image}>
        <View style={styles.containerTop}>
          <TextC variant="topText">Inicio de Sesión</TextC>

          <View style={styles.container}>
            <TextC variant="title">Bienvenido a CHAMBA</TextC>

            <TextC style={styles.tittle}>Ingresa tus datos</TextC>

            <TextInputC
              style="input"
              placeholder="Correo"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <TextInputC
              variant="input"
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <ButtonC title={loading ? "Ingresando..." : "Ingresar"} onPress={handlerSignIn} />

            <ButtonC title="Registrar" onPress={() => navigation.navigate("Register")} />
          </View>
        </View>
      </ImageBackground>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  containerTop: {
    marginTop: 30,
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    padding: 20,
  },
  tittle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1d0730",
  },
  image: {
    width: "100%",
    height: "100%",
    marginBottom: 20,
    borderRadius: 10,
  },
});
