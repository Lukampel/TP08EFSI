import { Dimensions, Image, Pressable, StyleSheet } from "react-native";

const screenWidth = Dimensions.get("window").width;
const imageSize = screenWidth / 3;

export default function ProfileGridItem({ post, onPress }) {
  return (
    <Pressable onPress={onPress}>
      <Image source={{ uri: post.image }} style={styles.image} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  image: {
    width: imageSize,
    height: imageSize,
    borderWidth: 0.5,
    borderColor: "#ffffff",
    backgroundColor: "#efefef",
  },
});