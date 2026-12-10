
import { Stack } from "expo-router";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#2563eb",
          },
          headerTintColor: "white",
          headerTitleStyle: {
            fontWeight: "bold",
          },
        }}
      >
        <Stack.Screen name="index" options={{ title: "React Native Tutorial" }} />
        <Stack.Screen name="basic-components" options={{ title: "Basic Components" }} />
        <Stack.Screen name="interaction" options={{ title: "User Interaction" }} />
        <Stack.Screen name="layout" options={{ title: "Layout & Flexbox" }} />
        <Stack.Screen name="lists" options={{ title: "Lists" }} />
        <Stack.Screen name="inputs" options={{ title: "Inputs & Forms" }} />
        <Stack.Screen name="api-posts" options={{ title: "API Posts" }} />
      </Stack>
      <Toast />
    </>
  );
}
