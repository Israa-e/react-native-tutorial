
import {
  View,
  Text,
  SafeAreaView,
  Platform,
  StyleSheet,
} from "react-native";

export default function LayoutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Platform</Text>

      <Text>
        Current platform: {Platform.OS}
      </Text>

      <Text style={styles.heading}>Flexbox</Text>

      <View style={styles.row}>
        <View style={[styles.box, { backgroundColor: "red" }]}>
          <Text style={styles.boxText}>One</Text>
        </View>

        <View style={[styles.box, { backgroundColor: "blue" }]}>
          <Text style={styles.boxText}>Two</Text>
        </View>
      </View>

      <View style={styles.flexBox}>
        <View style={{ backgroundColor: "orange", flex: 1 }} />
        <View style={{ backgroundColor: "green", flex: 2 }} />
        <View style={{ backgroundColor: "purple", flex: 1 }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 15,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  box: {
    flex: 1,
    height: 100,
    justifyContent: "center",
    alignItems: "center",
  },
  boxText: {
    color: "white",
    fontWeight: "bold",
  },
  flexBox: {
    height: 250,
    marginTop: 20,
  },
});
