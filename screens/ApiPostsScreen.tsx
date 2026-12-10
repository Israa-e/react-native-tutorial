
import { useEffect, useState } from "react";

import {
  View,
  Text,
  Button,
  TextInput,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
} from "react-native";

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function ApiPostsScreen() {
  const [data, setData] = useState<Post[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const pageLimit = 10;

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      try {
        if (page === 1) {
          setIsLoading(true);
        } else {
          setIsLoadingMore(true);
        }

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${pageLimit}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const newData: Post[] = await response.json();

        if (!active) return;

        setData((prev) =>
          page === 1 ? newData : [...prev, ...newData]
        );
      } catch (error) {
        console.log(error);
      } finally {
        if (active) {
          setIsLoading(false);
          setIsLoadingMore(false);
        }
      }
    };

    fetchData();

    return () => {
      active = false;
    };
  }, [page]);

  const addPost = async () => {
    if (!title.trim() || !body.trim()) {
      alert("Please enter title and body");
      return;
    }

    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ title, body }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to add post");
      }

      const result = await response.json();

      const newPost: Post = {
        ...result,
        id: Date.now(),
      };

      setData((prev) => [newPost, ...prev]);
      setTitle("");
      setBody("");
    } catch (error) {
      console.log(error);
      alert("Could not add post");
    }
  };

  if (isLoading) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Posts</Text>

      {data.map((post) => (
        <View key={post.id} style={styles.card}>
          <Text style={styles.postTitle}>{post.title}</Text>
          <Text>{post.body}</Text>
        </View>
      ))}

      <Button
        title={isLoadingMore ? "Loading..." : "Load More"}
        onPress={() => setPage((prev) => prev + 1)}
        disabled={isLoadingMore}
      />

      <Text style={styles.heading}>Add New Post</Text>

      <TextInput
        style={styles.input}
        placeholder="Post title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Post body"
        value={body}
        onChangeText={setBody}
        multiline
      />

      <Button title="Add Post" onPress={addPost} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    gap: 12,
  },
  heading: {
    fontSize: 23,
    fontWeight: "bold",
    marginVertical: 10,
  },
  card: {
    padding: 15,
    backgroundColor: "#fed7aa",
    borderRadius: 8,
    gap: 8,
  },
  postTitle: {
    fontWeight: "bold",
    fontSize: 17,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
  },
});
