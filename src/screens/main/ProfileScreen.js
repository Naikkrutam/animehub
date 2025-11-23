// src/screens/main/ProfileScreen.js
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  Switch,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useTheme } from "@react-navigation/native";
import { signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";

import { auth, db } from "../../config/firebase";
import { useAuth } from "../../context/AuthContext";
import { useThemeMode } from "../../context/ThemeContext";

const ProfileScreen = () => {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useThemeMode();
  const navTheme = useTheme();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phone, setPhone] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Load profile from Firestore
  useEffect(() => {
    const loadProfile = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const ref = doc(db, "users", user.uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          const data = snap.data();
          setName(data.name || "");
          setAge(data.age || "");
          setPhone(data.phone || "");
          setAvatar(data.avatar || null);
        }
      } catch (e) {
        console.log("Error loading profile from Firestore", e);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [user]);

  // 🔹 Save profile to Firestore
  const handleSave = async () => {
    if (!user) return;

    try {
      const ref = doc(db, "users", user.uid);
      const profile = { name, age, phone, avatar };
      await setDoc(ref, profile, { merge: true });
      Alert.alert("Saved", "Your profile has been updated.");
    } catch (e) {
      Alert.alert("Error", "Could not save profile.");
      console.log(e);
    }
  };

  const pickImage = async () => {
    const { status } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission required",
        "We need access to your photos to set a profile picture."
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setAvatar(result.assets[0].uri);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // RootNavigator will redirect to Login automatically
    } catch (e) {
      Alert.alert("Error", "Could not log out.");
      console.log(e);
    }
  };

  if (loading) {
    return (
      <View
        style={[
          styles.loadingContainer,
          { backgroundColor: navTheme.colors.background },
        ]}
      >
        <Text style={{ color: navTheme.colors.text }}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: navTheme.colors.background },
      ]}
    >
      {/* Theme toggle row */}
      <View style={styles.themeRow}>
        <Text style={[styles.label, { color: navTheme.colors.text }]}>
          Dark mode
        </Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>

      {/* Avatar */}
      <TouchableOpacity style={styles.avatarWrapper} onPress={pickImage}>
        {avatar ? (
          <Image source={{ uri: avatar }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.avatarPlaceholder]}>
            <Text style={styles.avatarPlaceholderText}>Add photo</Text>
          </View>
        )}
      </TouchableOpacity>
      <Text style={[styles.avatarHint, { color: navTheme.colors.text }]}>
        Tap the image to change profile photo
      </Text>

      {/* Email (readonly) */}
      <View style={styles.field}>
        <Text style={[styles.label, { color: navTheme.colors.text }]}>
          Email
        </Text>
        <Text
          style={[
            styles.readonlyInput,
            {
              color: navTheme.colors.text,
              backgroundColor: navTheme.colors.card,
            },
          ]}
        >
          {user?.email || "-"}
        </Text>
      </View>

      {/* Name */}
      <View style={styles.field}>
        <Text style={[styles.label, { color: navTheme.colors.text }]}>
          Name
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: navTheme.colors.card,
              color: navTheme.colors.text,
              borderColor: navTheme.colors.border,
            },
          ]}
          placeholder="Enter your name"
          placeholderTextColor="#888"
          value={name}
          onChangeText={setName}
        />
      </View>

      {/* Age */}
      <View style={styles.field}>
        <Text style={[styles.label, { color: navTheme.colors.text }]}>
          Age
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: navTheme.colors.card,
              color: navTheme.colors.text,
              borderColor: navTheme.colors.border,
            },
          ]}
          placeholder="Enter your age"
          placeholderTextColor="#888"
          value={age}
          keyboardType="numeric"
          onChangeText={setAge}
        />
      </View>

      {/* Phone */}
      <View style={styles.field}>
        <Text style={[styles.label, { color: navTheme.colors.text }]}>
          Phone Number
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: navTheme.colors.card,
              color: navTheme.colors.text,
              borderColor: navTheme.colors.border,
            },
          ]}
          placeholder="Enter your phone number"
          placeholderTextColor="#888"
          value={phone}
          keyboardType="phone-pad"
          onChangeText={setPhone}
        />
      </View>

      {/* Save button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Save Profile</Text>
      </TouchableOpacity>

      {/* Logout button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
    flexGrow: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  themeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarWrapper: {
    alignSelf: "center",
    marginBottom: 8,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#ddd",
  },
  avatarPlaceholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  avatarPlaceholderText: {
    fontSize: 12,
    color: "#555",
  },
  avatarHint: {
    textAlign: "center",
    fontSize: 12,
    marginBottom: 16,
  },
  field: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    marginBottom: 4,
  },
  input: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
  },
  readonlyInput: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: "#ff5757",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  saveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  logoutButton: {
    backgroundColor: "#333",
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 12,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
});
