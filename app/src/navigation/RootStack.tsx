import { NavigationContainer } from "@react-navigation/native";
import React from "react";
import { MainStack } from "./MainStack";

export const RootStack = () => {
  return (
    <NavigationContainer>
      <MainStack />
    </NavigationContainer>
  );
};
