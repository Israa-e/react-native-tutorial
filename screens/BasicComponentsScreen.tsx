
import {
  ScrollView,
  View,
  Text,
  Image,
  ImageBackground,
  StyleSheet,
} from "react-native";

export default function BasicComponentsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>View & Text</Text>

      <View style={styles.box}>
        <Text style={styles.text}>Hello React Native!</Text>
      </View>

      <Text style={styles.heading}>Image</Text>

      <Image
        source={require("../assets/images/icon.png")}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.heading}>ImageBackground</Text>

      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
        }}
        style={styles.backgroundImage}
      >
        <Text style={styles.imageText}>Welcome!</Text>
      </ImageBackground>

      <Text style={styles.heading}>Text Styling</Text>

      <Text style={styles.styledText}>
        Bold, colored and centered text
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 20,
  },
  heading: {
    fontSize: 21,
    fontWeight: "bold",
  },
  box: {
    height: 100,
    backgroundColor: "blue",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  text: {
    color: "white",
    fontSize: 20,
  },
  image: {
    width: 120,
    height: 120,
    alignSelf: "center",
  },
  backgroundImage: {
    height: 180,
    justifyContent: "center",
    alignItems: "center",
  },
  imageText: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },
  styledText: {
    color: "orange",
    fontWeight: "bold",
    fontSize: 24,
    textAlign: "center",
  },
});
