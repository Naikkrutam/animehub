// src/screens/auth/RegisterScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase"; 
import Styles from "../../styles/AuthStyles";

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!email || !password) {
      return Alert.alert("Missing info", "Please enter email and password.");
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Success", "Account created! You can now login.");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Signup Failed", error.message);
    }
  };

  return (
    <View style={Styles.container}>
      <Image
        source={require("../../../assets/images/logo.png")}
        style={Styles.logo}
      />
      <Text style={Styles.appTitle}>AnimeHub</Text>

      <View style={Styles.card}>
        <Text style={Styles.screenTitle}>Create Account</Text>

        <TextInput
          style={Styles.input}
          placeholder="Email"
          value={email}
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={setEmail}
        />

        <TextInput
          style={Styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={Styles.primaryButton} onPress={handleSignup}>
          <Text style={Styles.primaryButtonText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={Styles.linkText}>Back to Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
