
import { useState } from "react";

import {
  View,
  Text,
  Button,
  Pressable,
  Alert,
  Modal,
  StyleSheet,
} from "react-native";

export default function InteractionScreen() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Button</Text>

      <Button
        title="Click Here"
        color="red"
        onPress={() => console.log("Button clicked")}
      />

      <Text style={styles.heading}>Pressable</Text>

      <Pressable
        style={styles.pressable}
        onPress={() => console.log("Pressed")}
        onLongPress={() => console.log("Long Pressed")}
      >
        <Text style={styles.pressableText}>Press Me</Text>
      </Pressable>

      <Text style={styles.heading}>Alert</Text>

      <Button
        title="Delete My Account"
        color="red"
        onPress={() =>
          Alert.alert(
            "Are you sure?",
            "Your account will be deleted",
            [
              { text: "Yes", onPress: () => Alert.alert("Deleted") },
              { text: "No", style: "cancel" },
            ]
          )
        }
      />

      <Text style={styles.heading}>Modal</Text>

      <Button title="Open Modal" onPress={() => setIsOpen(true)} />

      <Modal visible={isOpen} animationType="slide">
        <View style={styles.modal}>
          <Text style={styles.heading}>Important Information</Text>
          <Button title="Close" onPress={() => setIsOpen(false)} />
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
  },
  pressable: {
    backgroundColor: "blue",
    padding: 15,
    borderRadius: 8,
  },
  pressableText: {
    color: "white",
    textAlign: "center",
  },
  modal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
});
