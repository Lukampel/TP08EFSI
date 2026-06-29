import { useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ActionBar from "../components/ActionBar";

export default function PostDetailScreen({ route, navigation }) {
  const { post } = route.params;

  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  function handleLike() {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }

    setLiked(!liked);
  }

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <FlatList
        data={post.comments}
        keyExtractor={(item, index) => `comment-${index}`}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Pressable onPress={() => navigation.navigate("Profile")}>
                <Image source={{ uri: post.avatar }} style={styles.avatar} />
              </Pressable>

              <View>
                <Text style={styles.username}>{post.username}</Text>
                <Text style={styles.location}>{post.location}</Text>
              </View>
            </View>

            <Image source={{ uri: post.image }} style={styles.image} />

            <ActionBar liked={liked} onLike={handleLike} />

            <Text style={styles.likes}>{likes} Me gusta</Text>

            <Text style={styles.caption}>
              <Text style={styles.username}>{post.username}</Text> {post.caption}
            </Text>

            <View style={styles.tagsContainer}>
              {post.tags.map((tag) => (
                <Text key={tag} style={styles.tag}>
                  {tag}
                </Text>
              ))}
            </View>

            <Text style={styles.date}>{post.date}</Text>

            <Text style={styles.commentsTitle}>Comentarios</Text>
          </>
        }
        renderItem={({ item, index }) => (
          <View style={styles.comment}>
            <Text style={styles.commentText}>
              <Text style={styles.username}>usuario_{index + 1}</Text> {item}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },
  header: {
    height: 58,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#efefef",
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  username: {
    fontWeight: "700",
    color: "#262626",
  },
  location: {
    fontSize: 12,
    color: "#737373",
  },
  image: {
    width: "100%",
    height: 440,
    backgroundColor: "#efefef",
  },
  likes: {
    paddingHorizontal: 12,
    fontWeight: "700",
    marginBottom: 6,
  },
  caption: {
    paddingHorizontal: 12,
    lineHeight: 20,
    marginBottom: 8,
    color: "#262626",
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 12,
    gap: 8,
    marginBottom: 8,
  },
  tag: {
    color: "#00376b",
    fontSize: 14,
  },
  date: {
    paddingHorizontal: 12,
    color: "#8e8e8e",
    fontSize: 12,
    textTransform: "uppercase",
    marginBottom: 14,
  },
  commentsTitle: {
    paddingHorizontal: 12,
    fontWeight: "700",
    fontSize: 16,
    marginBottom: 8,
  },
  comment: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#efefef",
  },
  commentText: {
    fontSize: 14,
    color: "#262626",
    lineHeight: 20,
  },
});