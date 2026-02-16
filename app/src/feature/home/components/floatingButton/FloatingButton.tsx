import AntDesign from "@expo/vector-icons/AntDesign";
import React from "react";
import { Pressable } from "react-native";
import { styles } from "./styles";
import { colors } from "@/src/theme/colors";

interface FloatingButtonProps {
  onPress: () => void;
}
export const FloatingButton = ({ onPress }: FloatingButtonProps) => {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <AntDesign name="plus" size={24} color={colors.white} />
    </Pressable>
  );
};
