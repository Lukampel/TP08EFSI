import { FlatList, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProfileHeader from "../components/ProfileHeader";
import ProfileGridItem from "../components/ProfileGridItem";
import { user } from "../data/mockData";

export default function ProfileScreen({ navigation, posts }) {
  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <FlatList
        data={posts}
        keyExtractor={(item) => `profile-${item.id}`}
        numColumns={3}
        ListHeaderComponent={
          <ProfileHeader user={user} postsCount={posts.length} />
        }
        renderItem={({ item }) => (
          <ProfileGridItem
            post={item}
            onPress={() => navigation.navigate("PostDetail", { post: item })}
          />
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
});