
import {
  View,
  Text,
  ScrollView,
  FlatList,
  SectionList,
  StyleSheet,
} from "react-native";

const users = [
  { id: "1", name: "Israa", age: 25 },
  { id: "2", name: "Sara", age: 23 },
  { id: "3", name: "Mona", age: 22 },
  { id: "4", name: "Ahmed", age: 26 },
];

const sections = [
  {
    title: "Developers",
    data: ["Israa", "Sara"],
  },
  {
    title: "Designers",
    data: ["Mona", "Ahmed"],
  },
];

export default function ListsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>ScrollView</Text>

      <ScrollView horizontal>
        {users.map((user) => (
          <View key={user.id} style={styles.card}>
            <Text>{user.name}</Text>
          </View>
        ))}
      </ScrollView>

      <Text style={styles.heading}>FlatList</Text>

      <FlatList
        data={users}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item.name}</Text>
            <Text>{item.age}</Text>
          </View>
        )}
        ItemSeparatorComponent={() => (
          <View style={{ height: 5 }} />
        )}
        ListHeaderComponent={<Text>Users List</Text>}
        ListFooterComponent={<Text>End of Users</Text>}
        ListEmptyComponent={<Text>No Users</Text>}
      />

      <Text style={styles.heading}>SectionList</Text>

      <SectionList
        sections={sections}
        scrollEnabled={false}
        keyExtractor={(item, index) => item + index}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionTitle}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>{item}</Text>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    gap: 15,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },
  card: {
    backgroundColor: "#fed7aa",
    padding: 15,
    borderRadius: 8,
    marginVertical: 5,
    minWidth: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    backgroundColor: "#dbeafe",
    padding: 10,
  },
});
