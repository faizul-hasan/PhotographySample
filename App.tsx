import React from "react";
import { StatusBar } from "expo-status-bar";
import ScreenWrapper from "./src/components/ScreenWrapper";
import PhotographyScreen from "./src/screens/PhotographyScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaProvider>
      <ScreenWrapper>
        <StatusBar style="light" />
        <PhotographyScreen />
      </ScreenWrapper>
    </SafeAreaProvider>
  );
}
