import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#101713" },
          headerTintColor: "#F4F7F2",
          headerTitleStyle: { fontWeight: "700" },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: "#101713" }
        }}
      >
        <Stack.Screen name="index" options={{ title: "FitPlan", headerShown: false }} />
        <Stack.Screen name="details/[id]" options={{ title: "Egzersiz Detayı", headerBackTitle: "Geri" }} />
        <Stack.Screen name="about" options={{ title: "Hakkında", headerBackTitle: "Geri" }} />
      </Stack>
    </>
  );
}
