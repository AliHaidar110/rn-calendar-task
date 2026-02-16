import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 5,
    position: "absolute",
    top: 40,
    flexDirection: "row",
    alignItems: "center",
    width: "90%",
    alignSelf: "center",
    height: 60,
    zIndex: 100,
    borderWidth: 1,
  },
  success:{
    color: "green",
    fontWeight:"500"
  },
  error: {
    color: "red",
    
  }
});
