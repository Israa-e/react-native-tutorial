
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView, View, Text, Button, StyleSheet } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const { name } = useLocalSearchParams<{ name?: string }>();
  const lessons = [
    { title: "Basic Components", screen: "/basic-components" },
    { title: "Interaction: Button, Modal, Alert", screen: "/interaction" },
    { title: "Layout & Flexbox", screen: "/layout" },
    { title: "Lists: FlatList & SectionList", screen: "/lists" },
    { title: "Inputs & Forms", screen: "/inputs" },
    { title: "API & Posts", screen: "/api-posts" },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>React Native Tutorial</Text>
      <Text style={styles.subtitle}>
        Welcome, {name ?? "Esraa"}! Choose a lesson to start
      </Text>

      {lessons.map((lesson, index) => (
        <View style={styles.card} key={lesson.screen}>
          <Text style={styles.number}>Lesson {index + 1}</Text>
          <Text style={styles.lessonTitle}>{lesson.title}</Text>

          <Button
            title="Open Lesson"
            onPress={() => router.push(lesson.screen as any)}
          />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f1f5f9",
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
  },
  subtitle: {
    textAlign: "center",
    color: "#64748b",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 10,
    marginBottom: 15,
    gap: 10,
  },
  number: {
    color: "#2563eb",
    fontWeight: "bold",
  },
  lessonTitle: {
    fontSize: 17,
    fontWeight: "600",
  },
});
