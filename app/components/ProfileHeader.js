import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileHeader({ user, postsCount }) {
  return (
    <View style={styles.container}>
      <View style={styles.topSection}>
        <Image source={{ uri: user.profilePic }} style={styles.profileImage} />

        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{postsCount}</Text>
            <Text style={styles.statLabel}>Publicaciones</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>{user.followers}</Text>
            <Text style={styles.statLabel}>Seguidores</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>{user.following}</Text>
            <Text style={styles.statLabel}>Seguidos</Text>
          </View>
        </View>
      </View>

      <View style={styles.bioContainer}>
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.bio}>{user.bio}</Text>
        <Text style={styles.link}>michihouse.com</Text>
      </View>

      <View style={styles.buttonsRow}>
        <Pressable style={styles.editButton}>
          <Text style={styles.editButtonText}>Editar perfil</Text>
        </Pressable>

        <Pressable style={styles.iconButton}>
          <Ionicons name="person-add-outline" size={18} color="#262626" />
        </Pressable>
      </View>

      <View style={styles.highlights}>
        <View style={styles.highlight}>
          <View style={styles.highlightCircle}>
            <Text style={styles.highlightEmoji}>🐱</Text>
          </View>
          <Text style={styles.highlightText}>BTS</Text>
        </View>

        <View style={styles.highlight}>
          <View style={styles.highlightCircle}>
            <Text style={styles.highlightEmoji}>🎥</Text>
          </View>
          <Text style={styles.highlightText}>Fotos</Text>
        </View>
      </View>

      <View style={styles.tabs}>
        <Ionicons name="grid-outline" size={22} color="#262626" />
        <Ionicons name="play-outline" size={22} color="#8e8e8e" />
        <Ionicons name="person-circle-outline" size={22} color="#8e8e8e" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffffff",
  },
  topSection: {
    paddingHorizontal: 16,
    paddingTop: 18,
    flexDirection: "row",
    alignItems: "center",
  },
  profileImage: {
    width: 86,
    height: 86,
    borderRadius: 43,
    marginRight: 24,
  },
  statsContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stat: {
    alignItems: "center",
  },
  statNumber: {
    fontWeight: "700",
    fontSize: 17,
    color: "#262626",
  },
  statLabel: {
    fontSize: 12,
    color: "#262626",
    marginTop: 2,
  },
  bioContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  name: {
    fontWeight: "700",
    fontSize: 14,
    color: "#262626",
  },
  bio: {
    fontSize: 14,
    color: "#262626",
    marginTop: 2,
  },
  link: {
    color: "#00376b",
    fontWeight: "600",
    marginTop: 2,
  },
  buttonsRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginTop: 14,
    gap: 8,
  },
  editButton: {
    flex: 1,
    height: 34,
    borderRadius: 8,
    backgroundColor: "#efefef",
    justifyContent: "center",
    alignItems: "center",
  },
  editButtonText: {
    fontWeight: "700",
    color: "#262626",
  },
  iconButton: {
    width: 42,
    height: 34,
    borderRadius: 8,
    backgroundColor: "#efefef",
    justifyContent: "center",
    alignItems: "center",
  },
  highlights: {
    flexDirection: "row",
    paddingHorizontal: 16,
    paddingVertical: 18,
    gap: 18,
  },
  highlight: {
    alignItems: "center",
  },
  highlightCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: "#dbdbdb",
    justifyContent: "center",
    alignItems: "center",
  },
  highlightEmoji: {
    fontSize: 28,
  },
  highlightText: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "600",
  },
  tabs: {
    height: 46,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#efefef",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});