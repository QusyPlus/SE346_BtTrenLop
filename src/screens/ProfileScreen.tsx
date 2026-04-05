import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ navigation }: any) {
  const [name, setName] = useState("Alice");
  const [email, setEmail] = useState("test@mail.com");
  const [address, setAddress] = useState("xxxxxxxx");
  const [avatar, setAvatar] = useState("http://xxxx.xxx.xxxx");
  const [desc, setDesc] = useState("");

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{name}!</Text>
        <View style={styles.avatarLarge}>
            <Ionicons name="image-outline" size={32} color="black" />
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text>Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />
      </View>

      <View style={styles.inputGroup}>
        <Text>Email</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} />
      </View>

      <View style={styles.inputGroup}>
        <Text>Address</Text>
        <TextInput
          style={styles.input}
          value={address}
          onChangeText={setAddress}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text>Avatar URL</Text>
        <TextInput
          style={styles.input}
          value={avatar}
          onChangeText={setAvatar}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text>Description</Text>
        <TextInput
          style={[styles.input, { height: 100 }]}
          multiline
          value={desc}
          onChangeText={setDesc}
        />
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.saveBtn}>
          <Text style={styles.btnText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.btnText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 30,
  },
  title: { fontSize: 40, fontWeight: "bold" },
  avatarLarge: {
    width: 80,
    height: 60,
    borderWidth: 1,
    backgroundColor: "#eee",
  },
  inputGroup: { marginBottom: 15 },
  input: { borderWidth: 1, padding: 10, marginTop: 5 },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 50,
  },
  saveBtn: { borderWidth: 2, padding: 15, width: "45%", alignItems: "center" },
  logoutBtn: {
    borderWidth: 2,
    padding: 15,
    width: "45%",
    alignItems: "center",
  },
  btnText: { fontWeight: "bold", fontSize: 16 },
});
