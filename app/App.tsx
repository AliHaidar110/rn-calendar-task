import React from "react";
import { RootStack } from "./src/navigation/RootStack";
import AppProviders from "./src/providers/AppProviders";

export default function App() {
  return (
    <AppProviders>
      <RootStack />
    </AppProviders>
  );
}
