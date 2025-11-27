import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import StarVectorIcon from "../../assets/starVectorIcon";

type PromptInputProps = {
  value: string;
  onChangeText: (text: string) => void;
};

const PromptInput: React.FC<PromptInputProps> = ({ value, onChangeText }) => {
  return (
    <View style={styles.container}>
      <TextInput
        multiline
        value={value}
        onChangeText={onChangeText}
        placeholder="Describe the scene around your product..."
        placeholderTextColor="#CCCCCC"
        style={styles.input}
      />
      <TouchableOpacity style={styles.shuffleButton}>
        <StarVectorIcon height={18} width={18} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 14,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#454545",
  },
  input: {
    minHeight: 70,
    fontSize: 12,
    paddingRight: 40,
    textAlignVertical: "top",
    color: "#FFF",
  },
  shuffleButton: {
    position: "absolute",
    right: 20,
    bottom: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default PromptInput;
