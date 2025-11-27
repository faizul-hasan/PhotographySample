import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export type Tab = {
  id: string;
  label?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  color?: any;
};

type TopTabsProps = {
  tabs: Tab[];
  activeTabId: string;
};

const TopTabs: React.FC<TopTabsProps> = ({ tabs, activeTabId }) => {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId;
        return (
          <View key={tab.id} style={styles.tabItem}>
            <View style={[styles.iconWrapper]}>
              <Ionicons name={tab.icon} size={18} color={tab.color} />
            </View>
            <Text
              style={[styles.label, isActive && styles.labelActive]}
              numberOfLines={1}
            >
              {tab.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 20,
    backgroundColor: "#1B1D1E",
  },
  tabItem: {
    alignItems: "center",
    flex: 1,
  },
  iconWrapper: {
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
    marginBottom: 4,
  },
  label: {
    fontSize: 10,
    color: "#7C878E",
  },
  labelActive: {
    color: "#FFFFFF",
    fontWeight: "500",
  },
});

export default TopTabs;
