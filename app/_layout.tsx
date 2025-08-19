import { Stack } from "expo-router";
import React from "react";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Cat List" }} />
      <Stack.Screen name="detail" options={{ title: "Cat Detail" }} />
    </Stack>
  );
}
