import React from "react";
import { View } from "react-native";

interface SpacerProps {
  mt?: number;
}
export const Spacer = ({ mt }: SpacerProps) => {
  return <View style={{ marginTop: mt }} />;
};
