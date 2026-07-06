import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import FeedScreen from "../screens/FeedScreen";
import ProfileScreen from "../screens/ProfileScreen";
import SearchScreen from "../screens/SearchScreen";
import ExploreScreen from "../screens/ExploreScreen";
import ReelsScreen from "../screens/ReelsScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs({ posts, loading, error }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 64,
          backgroundColor: "#ffffff",
          borderTopColor: "#dbdbdb",
          borderTopWidth: 1,
          paddingTop: 8,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: "#000000",
        tabBarInactiveTintColor: "#262626",
        tabBarIcon: ({ focused, color }) => {
          let iconName = "ellipse-outline";

          if (route.name === "Home") {
            iconName = focused ? "home" : "home-outline";
          }

          if (route.name === "Search") {
            iconName = focused ? "search" : "search-outline";
          }

          if (route.name === "Explore") {
            iconName = focused ? "compass" : "compass-outline";
          }

          if (route.name === "Reels") {
            iconName = focused ? "play-circle" : "play-circle-outline";
          }

          if (route.name === "Profile") {
            iconName = focused ? "person-circle" : "person-circle-outline";
          }

          return <Ionicons name={iconName} size={27} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home">
        {(props) => (
          <FeedScreen
            {...props}
            posts={posts}
            loading={loading}
            error={error}
          />
        )}
      </Tab.Screen>

      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Reels" component={ReelsScreen} />

      <Tab.Screen name="Profile">
        {(props) => <ProfileScreen {...props} posts={posts} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}   