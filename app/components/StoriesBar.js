import { FlatList, Image, StyleSheet, Text, View } from "react-native";

export default function StoriesBar({ posts }) {
  const stories = posts.slice(0, 8);

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        data={stories}
        keyExtractor={(item) => `story-${item.id}`}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.story}>
            <View style={styles.storyBorder}>
              <Image source={{ uri: item.avatar }} style={styles.storyImage} />
            </View>

            <Text style={styles.username} numberOfLines={1}>
              {item.username}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#efefef",
  },
  story: {
    width: 78,
    alignItems: "center",
  },
  storyBorder: {
    width: 66,
    height: 66,
    borderRadius: 33,
    padding: 3,
    backgroundColor: "#d62976",
    justifyContent: "center",
    alignItems: "center",
  },
  storyImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#ffffff",
  },
  username: {
    width: 70,
    marginTop: 6,
    fontSize: 12,
    color: "#262626",
    textAlign: "center",
  },
});