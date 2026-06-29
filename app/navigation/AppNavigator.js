import { useEffect, useState } from "react";
import { Pressable } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import FeedScreen from "../screens/FeedScreen";
import PostDetailScreen from "../screens/PostDetailScreen";
import ProfileScreen from "../screens/ProfileScreen";
import { getCatPosts } from "../services/catApi";
import { user } from "../data/mockData";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPosts() {
      try {
        const catPosts = await getCatPosts();
        setPosts(catPosts);
      } catch (err) {
        setError("No se pudieron cargar las imágenes.");
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: "#ffffff",
            },
            headerTitleStyle: {
              fontWeight: "700",
            },
            headerShadowVisible: false,
            contentStyle: {
              backgroundColor: "#ffffff",
            },
          }}
        >
          <Stack.Screen
            name="Feed"
            options={({ navigation }) => ({
              title: "Instagram",
              headerRight: () => (
                <Pressable onPress={() => navigation.navigate("Profile")}>
                  <Ionicons name="person-circle-outline" size={28} color="#262626" />
                </Pressable>
              ),
            })}
          >
            {(props) => (
              <FeedScreen
                {...props}
                posts={posts}
                loading={loading}
                error={error}
              />
            )}
          </Stack.Screen>

          <Stack.Screen
            name="PostDetail"
            component={PostDetailScreen}
            options={{
              title: "Publicación",
            }}
          />

          <Stack.Screen
            name="Profile"
            options={{
              title: user.username,
            }}
          >
            {(props) => <ProfileScreen {...props} posts={posts} />}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}