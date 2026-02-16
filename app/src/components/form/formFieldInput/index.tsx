import { Spacer } from "@/src/components/Spacer";
import { spacing } from "@/src/theme/sizes";
import React from "react";
import { TextInput } from "react-native";
import { FormFieldLabel } from "../formFieldLabel";
import { styles } from "./styles";
interface FormFieldInputProps extends React.ComponentProps<typeof TextInput> {
  value: string;
  setValue: (value: string) => void;
  label: string;
}
export const FormFieldInput = (props: FormFieldInputProps) => {
  const { value, setValue, label } = props;
  return (
    <>
      <FormFieldLabel label={label} />
      <Spacer mt={spacing.spacing1_75} />
      <TextInput
        {...props}
        value={value}
        onChangeText={setValue}
        placeholder={`Please Enter ${label}`}
        style={styles.textInput}
      />
    </>
  );
};
