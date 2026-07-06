import { useEffect, useState } from "react";
import { Pressable } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import BottomTabs from "./BottomTabs";
import PostDetailScreen from "../screens/PostDetailScreen";
import { getCatPosts } from "../services/catApi";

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
            name="MainTabs"
            options={{
              title: "Instagram",
              headerRight: () => (
                <Pressable>
                  <Ionicons
                    name="paper-plane-outline"
                    size={26}
                    color="#262626"
                  />
                </Pressable>
              ),
            }}
          >
            {(props) => (
              <BottomTabs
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
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}