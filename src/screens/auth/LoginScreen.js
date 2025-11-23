// src/screens/auth/LoginScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";

import { auth } from "../../config/firebase";
import Styles from "../../styles/AuthStyles";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      return Alert.alert("Missing info", "Please enter email and password.");
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // RootNavigator will switch to AppTabs when user is logged in
    } catch (error) {
      Alert.alert("Login Failed", error.message);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      return Alert.alert(
        "Enter email",
        "Please enter your email above so we can send reset link."
      );
    }
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert("Check your inbox", "Password reset link sent to your email.");
    } catch (error) {
      Alert.alert("Error", error.message);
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
        <Text style={Styles.screenTitle}>Welcome Back</Text>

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

        {/* Forgot password */}
        <TouchableOpacity onPress={handleForgotPassword}>
          <Text style={Styles.subLinkText}>Forgot password?</Text>
        </TouchableOpacity>

        {/* Login button */}
        <TouchableOpacity style={Styles.primaryButton} onPress={handleLogin}>
          <Text style={Styles.primaryButtonText}>Login</Text>
        </TouchableOpacity>

        {/* Go to register */}
        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={Styles.linkText}>Create New Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
