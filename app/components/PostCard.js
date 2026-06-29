import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import ActionBar from "./ActionBar";

export default function PostCard({ post, onOpenPost }) {
  const [liked, setLiked] = useState(false);

  const totalLikes = liked ? post.likes + 1 : post.likes;

  function handleLike() {
    setLiked(!liked);
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={{ uri: post.avatar }} style={styles.avatar} />

        <View style={styles.userInfo}>
          <Text style={styles.username}>{post.username}</Text>
          <Text style={styles.location}>{post.location}</Text>
        </View>

        <Ionicons name="ellipsis-horizontal" size={20} color="#262626" />
      </View>

      <Pressable onPress={onOpenPost}>
        <Image source={{ uri: post.image }} style={styles.postImage} />
      </Pressable>

      <ActionBar liked={liked} onLike={handleLike} onComment={onOpenPost} />

      <Text style={styles.likes}>{totalLikes} Me gusta</Text>

      <Text style={styles.caption}>
        <Text style={styles.username}>{post.username}</Text> {post.caption}
      </Text>

      <Pressable onPress={onOpenPost}>
        <Text style={styles.seeMore}>Ver publicación completa</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#efefef",
  },
  header: {
    height: 56,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontWeight: "700",
    color: "#262626",
  },
  location: {
    fontSize: 12,
    color: "#262626",
    marginTop: 1,
  },
  postImage: {
    width: "100%",
    height: 420,
    backgroundColor: "#efefef",
  },
  likes: {
    paddingHorizontal: 12,
    fontWeight: "700",
    marginBottom: 6,
    color: "#262626",
  },
  caption: {
    paddingHorizontal: 12,
    fontSize: 14,
    lineHeight: 20,
    color: "#262626",
    marginBottom: 6,
  },
  seeMore: {
    paddingHorizontal: 12,
    paddingBottom: 12,
    color: "#737373",
    fontSize: 14,
  },
});