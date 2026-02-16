import { StyleSheet, Text, View } from "react-native";
import React from "react";

export const ErrorScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={{ color: "red" }}>
        An error occurred while fetching tasks.
      </Text>
    </View>
  );
};

export default Error;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
