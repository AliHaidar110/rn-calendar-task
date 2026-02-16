import { Pressable, StyleSheet, Text } from "react-native";
import React, { useState } from "react";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { Spacer } from "@/src/components/Spacer";
import { FormFieldInput } from "@/src/components/form/formFieldInput";
import { FormFieldLabel } from "@/src/components/form/formFieldLabel";
import { colors } from "@/src/theme/colors";
import { spacing } from "@/src/theme/sizes";
import { useSubmitTask } from "@/src/api/tasks/create";
import { format } from "date-fns/format";
import AntDesign from "@expo/vector-icons/AntDesign";
import DateTimePicker from "@react-native-community/datetimepicker";

export const FormSheet = () => {
  const mutation = useSubmitTask();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date(0));
  const snapePoints = ["60%"];
  const bottomSheetRef = React.useRef<BottomSheet>(null);

  const onClose = () => {
    bottomSheetRef.current?.close();

    setTitle("");
    setDescription("");
    setDate(new Date(0));
  };
  const onSubmit = () => {
    const formattedDate = format(date, "yyyy-MM-dd");

    mutation.mutate({
      title,
      description,
      date: formattedDate,
    });
    bottomSheetRef.current?.close();
  };
  return (
    <BottomSheet index={-1} snapPoints={snapePoints} ref={bottomSheetRef}>
      <BottomSheetView style={{ padding: 24 }}>
        <Pressable onPress={onClose} style={styles.closeButton}>
          <AntDesign name="close" size={14} color="black" />
        </Pressable>
        <Spacer mt={spacing.spacing5} />
        <FormFieldInput label="Title" value={title} setValue={setTitle} />
        <Spacer mt={spacing.spacing3} />
        <FormFieldInput
          label="Description"
          value={description}
          setValue={setDescription}
          multiline
        />
        <Spacer mt={spacing.spacing3} />
        <FormFieldLabel label="Date" />
        <Spacer mt={spacing.spacing1_75} />
        <DateTimePicker
          style={{
            height: 100,
          }}
          value={date}
          dateFormat="day month year"
          onChange={(evt, selectedDate) => {
            setDate(selectedDate);
          }}
        />
        <Spacer mt={50} />

        <Pressable onPress={onSubmit} style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save</Text>
        </Pressable>
      </BottomSheetView>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  closeButton: {
    position: "absolute",
    top: 0,
    right: 10,
    backgroundColor: "#e0e0e0",
    width: 40,
    height: 40,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  saveButton: {
    width: "90%",
    backgroundColor: colors.primary,
    alignSelf: "center",
    borderRadius: 8,
    padding: 8,
  },
  saveButtonText: {
    color: "white",
    textAlign: "center",
    padding: 10,
  },
});
