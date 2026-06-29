import { Pressable, StyleSheet, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ActionBar({ liked, onLike, onComment }) {
  return (
    <View style={styles.container}>
      <View style={styles.leftActions}>
        <Pressable onPress={onLike}>
          <Ionicons
            name={liked ? "heart" : "heart-outline"}
            size={28}
            color={liked ? "#ed4956" : "#262626"}
          />
        </Pressable>

        <Pressable onPress={onComment}>
          <Ionicons name="chatbubble-outline" size={26} color="#262626" />
        </Pressable>

        <Pressable>
          <Ionicons name="paper-plane-outline" size={26} color="#262626" />
        </Pressable>
      </View>

      <Pressable>
        <Ionicons name="bookmark-outline" size={26} color="#262626" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  leftActions: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
  },
});