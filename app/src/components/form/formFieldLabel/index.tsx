import React from "react";
import { Text } from "react-native";
import { styles } from "./styles";

interface FormFieldLabelProps {
  label: string;
}
export const FormFieldLabel: React.FC<FormFieldLabelProps> = ({ label }) => {
  return <Text style={styles.formFieldLabel}>{label}</Text>;
};
