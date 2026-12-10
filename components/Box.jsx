import { StyleSheet, Text, View } from "react-native";

export default function Box({ style }) {
  return (
    <View style={[styles.box, style]}>
      <Text style={[styles.text]}>Flex shrink - 1</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  box: {
    backgroundColor: "white",
    padding: 20,
    marginVertical: 10,
  },
  text: {
    fontSize:26,
    textAlign:"center"
  },
});
