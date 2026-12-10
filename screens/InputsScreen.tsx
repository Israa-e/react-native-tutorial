
import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  Switch,
  Button,
  StyleSheet,
} from "react-native";

export default function InputsScreen() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isEnabled, setIsEnabled] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({
    username: "",
    password: "",
  });
  const [successMsg, setSuccessMsg] = useState("");

  const validateForm = () => {
    const newErrors = {
      username: "",
      password: "",
    };

    if (!username.trim()) {
      newErrors.username = "Username is required";
    } else if (username.length < 4) {
      newErrors.username = "At least 4 characters";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "At least 6 characters";
    }

    setErrors(newErrors);

    if (newErrors.username || newErrors.password) {
      setSuccessMsg("");
      return;
    }

    setSuccessMsg("You have created your account!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>TextInput</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
        autoCapitalize="words"
      />

      <TextInput
        style={styles.input}
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.heading}>Switch</Text>

      <Switch
        value={isEnabled}
        onValueChange={setIsEnabled}
        trackColor={{ true: "green", false: "red" }}
      />

      <Text style={styles.heading}>Login Form</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      {errors.username !== "" && (
        <Text style={styles.error}>{errors.username}</Text>
      )}

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {errors.password !== "" && (
        <Text style={styles.error}>{errors.password}</Text>
      )}

      <Button title="Create Account" onPress={validateForm} />

      {successMsg !== "" && (
        <Text style={styles.success}>{successMsg}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    minHeight: 45,
  },
  error: {
    color: "red",
  },
  success: {
    color: "green",
    fontWeight: "bold",
  },
});
