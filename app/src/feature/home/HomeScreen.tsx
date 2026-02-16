import { useGetAllTasks } from "@/src/api/tasks/getAll";
import { ErrorScreen } from "@/src/components/Error";
import { LoadingScreen } from "@/src/components/Loading";
import { NavigationKey } from "@/src/navigation/NavigationKey";
import BottomSheet from "@gorhom/bottom-sheet";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View } from "react-native";
import { Calendar } from "react-native-calendars";
import { FloatingButton } from "./components/floatingButton/FloatingButton";
import { FormSheet } from "./components/formSheet";

export const HomeScreen = () => {
  const navigation = useNavigation();
  const { data, isLoading, error } = useGetAllTasks();
  const bottomSheetRef = React.useRef<BottomSheet>(null);
  const markedDates = data?.reduce((acc, task) => {
    acc[task.date] = { marked: true };
    return acc;
  }, {});
  if (isLoading) {
    return <LoadingScreen />;
  }
  if (error) {
    return <ErrorScreen />;
  }

  const onDayPress = (day) => {
    if (!markedDates?.[day.dateString]) {
      return;
    }
    const taskForTheDay = data.find((task) => task.date === day.dateString);
    navigation.navigate(NavigationKey.TASKS_DETAILS, {
      id: taskForTheDay.id,
    });
  };

  return (
    <View style={styles.contentContainer}>
      <Calendar markedDates={markedDates} onDayPress={onDayPress} />
      <FloatingButton
        onPress={() => {
          bottomSheetRef.current?.expand();
        }}
      />
      <FormSheet />
    </View>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
  },
});
