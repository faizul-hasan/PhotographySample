import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import TopTabs, { Tab } from "./TopTabs";

type HeaderProps = {
  title: string;
  onBackPress?: () => void;
};
const TABS: Tab[] = [
  { id: "home", label: "Home", icon: "home-outline", color: "#00FF7F" },
  { id: "videos", label: "Videos", icon: "videocam-outline", color: "#15F5BA" },
  {
    id: "photography",
    label: "Photography",
    icon: "image-outline",
    color: "#FF5580",
  },
  {
    id: "inaction",
    label: "In action",
    icon: "film-outline",
    color: "#EBF400",
  },
  {
    id: "commercial",
    label: "Commercial",
    icon: "star-outline",
    color: "#FF8F00",
  },
  { id: "arads", label: "AR Ads", icon: "cube-outline", color: "#FF8F00" },
];

const Header: React.FC<HeaderProps> = ({ title, onBackPress }) => {
  const [activeTab] = useState("photography");
  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBackPress}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={22} color="#ffffff" />
        </TouchableOpacity>

        <Text style={styles.title}>{title}</Text>

        <View style={styles.avatarWrapper}>
          <Image
            source={{ uri: "https://i.pravatar.cc/100?img=12" }}
            style={styles.avatar}
          />
        </View>
      </View>
      <TopTabs tabs={TABS} activeTabId={activeTab} />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    backgroundColor: "#1B1D1E",
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    flex: 1,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  avatarWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#fff",
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
});

export default Header;
