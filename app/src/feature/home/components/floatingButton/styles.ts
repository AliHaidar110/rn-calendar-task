import { colors } from "@/src/theme/colors";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  button: {
    width: 60,
    height: 60,
    borderRadius: 25,
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
});
