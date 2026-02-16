import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { HomeScreen } from "../feature/home/HomeScreen";
import { TasksDetailsScreen } from "../feature/tasks/TasksDetailsScreen";
import { NavigationKey } from "./NavigationKey";

export interface MainStackProps {
  [NavigationKey.HOME]: undefined;
  [NavigationKey.TASKS_DETAILS]: { id: string | undefined };
}

const Stack = createNativeStackNavigator<MainStackProps>();

export const MainStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name={NavigationKey.HOME} component={HomeScreen} />
      <Stack.Screen
        name={NavigationKey.TASKS_DETAILS}
        component={TasksDetailsScreen}
      />
    </Stack.Navigator>
  );
};
