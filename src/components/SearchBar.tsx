import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type SearchBarProps = {
  placeholder?: string;
};

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search for keyword ‘flowers’...",
}) => {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={18} color="#8A8B93" />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#6F7078"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#343839",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginHorizontal: 20,
    marginVertical: 12,
    height: 45,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#fff",
  },
});

export default SearchBar;
