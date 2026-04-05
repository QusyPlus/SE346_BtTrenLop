import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import db from "../database/db";

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState("test");
  const [email, setEmail] = useState("test@mail.com");
  const [password, setPassword] = useState("○○○○");
  const [confirmPassword, setConfirmPassword] = useState("○○○○");

  const handleRegister = async () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Password confirmation does not match");
      return;
    }

    try {
      await db.runAsync(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        [name, email, password],
      );
      Alert.alert("Success", "Account has been created!");
      navigation.navigate("Login");
    } catch (error) {
      Alert.alert("Error", "This email is already registered");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      <View style={styles.inputGroup}>
        <Text>Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="test"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholder="test@mail.com"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="○○○○"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text>Confirm Password</Text>
        <TextInput
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          placeholder="○○○○"
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Create</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },
  inputGroup: { marginBottom: 15 },
  input: { borderWidth: 1, borderColor: "#000", padding: 10, marginTop: 5 },
  button: {
    borderWidth: 2,
    borderColor: "#000",
    padding: 15,
    alignItems: "center",
    alignSelf: "center",
    width: 120,
    marginTop: 20,
  },
  buttonText: { fontSize: 18, fontWeight: "bold" },
});
