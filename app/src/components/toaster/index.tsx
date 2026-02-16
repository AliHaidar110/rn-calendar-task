import React from "react";
import { Text } from "react-native";
import Animated, { SlideInUp, SlideOutUp } from "react-native-reanimated";
import { styles } from "./styles";

interface ToasterProps {
  type: "success" | "error";
  message: string;
}

export const Toaster: React.FC<ToasterProps> = ({ type, message }) => {
  const errorMessageStyle = type === "success" ? styles.success : styles.error;
  return (
    <Animated.View
      entering={SlideInUp.delay(500)}
      exiting={SlideOutUp.delay(500)}
      style={[
        styles.container,
        { borderColor: type === "success" ? "green" : "red" },
      ]}
    >
      <Text style={errorMessageStyle}>{message}</Text>
    </Animated.View>
  );
};
