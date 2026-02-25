import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40, // Tambahan supaya tidak nempel ke atas
  },
  card: {
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    width: 325,
    marginBottom: 10,
  },
  avatar: {
    width: 75,
    height: 75,
    borderRadius: 999,
    marginRight: 10,
  },
  boldText: {
    fontWeight: "bold",
  },
});

export default styles;