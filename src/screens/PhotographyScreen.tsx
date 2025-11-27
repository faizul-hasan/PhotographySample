import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import PromptInput from "../components/PromptInput";
import TemplateGrid from "../components/TemplateGrid";
import { PHOTOGRAPHY_TEMPLATES, MONOCHROME_TEMPLATES } from "../data/templates";

const PhotographyScreen: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(
    PHOTOGRAPHY_TEMPLATES[0]?.id ?? null
  );

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Header title="Photography" />
      <SearchBar />
      <PromptInput value={prompt} onChangeText={setPrompt} />

      <TemplateGrid
        title="Or try suggested templates"
        data={PHOTOGRAPHY_TEMPLATES}
        selectedId={selectedTemplateId}
        onSelect={setSelectedTemplateId}
      />

      <TemplateGrid
        title="Monochrome"
        data={MONOCHROME_TEMPLATES}
        selectedId={selectedTemplateId}
        onSelect={setSelectedTemplateId}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#141718",
  },
  scrollContent: {
    paddingBottom: 32,
  },
});

export default PhotographyScreen;
