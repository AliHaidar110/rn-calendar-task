import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useGetTaskDetails } from "@/src/api/tasks/getOne";
import { RouteProp, useRoute } from "@react-navigation/native";
import { LoadingScreen } from "@/src/components/Loading";
import { ErrorScreen } from "@/src/components/Error";
import { sizes, spacing } from "@/src/theme/sizes";
import { colors } from "@/src/theme/colors";
import { Spacer } from "@/src/components/Spacer";
import { MainStackProps } from "@/src/navigation/MainStack";

type TaskDetailsScreenRouteProp = RouteProp<MainStackProps, "TasksDetails">;

export const TasksDetailsScreen = () => {
  const route = useRoute<TaskDetailsScreenRouteProp>();
  const id = route.params?.id;
  const { data, isLoading, error } = useGetTaskDetails(id);
  if (isLoading) {
    return <LoadingScreen />;
  }
  if (error) {
    return <ErrorScreen />;
  }

  return (
    <View style={styles.container}>
      <View
        style={{
          backgroundColor: colors.white,
          padding: spacing.spacing4,
          borderRadius: spacing.spacing2,
        }}
      >
        <Text style={styles.label}>Name: {data?.title}</Text>
        <Spacer mt={spacing.spacing3} />
        <Text style={styles.label}>Description: {data?.description}</Text>
        <Spacer mt={spacing.spacing3} />
        <Text style={styles.label}>date: {data?.date}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.spacing6,
  },
  label: {
    fontSize: sizes.subtitle,
    fontWeight: "bold",
  },
});
