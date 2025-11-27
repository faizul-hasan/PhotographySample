import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ListRenderItem,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { TemplateItem } from "../data/templates";

type TemplateGridProps = {
  title: string;
  data: TemplateItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

const TemplateGrid: React.FC<TemplateGridProps> = ({
  title,
  data,
  selectedId,
  onSelect,
}) => {
  const renderItem: ListRenderItem<TemplateItem> = ({ item }) => {
    const isSelected = item.id === selectedId;

    return (
      <TouchableOpacity
        style={styles.cardWrapper}
        activeOpacity={0.9}
        onPress={() => onSelect(item.id)}
      >
        <View style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.image} />
          {isSelected && (
            <View style={styles.tickContainer}>
              <Ionicons name="checkmark-circle" size={24} color="#00FF7F" />
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        numColumns={3}
        scrollEnabled={false}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.gridContent}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  title: {
    fontSize: 12,
    fontWeight: "500",
    color: "#CCCCCC",
    marginBottom: 8,
    marginTop: 4,
  },
  gridContent: {
    paddingBottom: 12,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 8,
  },
  cardWrapper: {
    flex: 1,
    marginHorizontal: 3,
  },
  card: {
    borderRadius: 8,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    aspectRatio: 1,
  },
  tickContainer: {
    position: "absolute",
    top: 6,
    right: 6,
  },
});

export default TemplateGrid;
