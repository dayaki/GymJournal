import { Tabs } from "expo-router";
import { Home, LineChart, Trophy } from "lucide-react-native";
import { Colors, Typography } from "../../constants/Theme";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors.surface,
          height: 90,
          paddingBottom: 10,
          paddingTop: 10,
          borderTopWidth: 0.5,
          borderTopColor: Colors.border,
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textLight,
        tabBarLabelStyle: {
          fontFamily: Typography.fontFamily.medium,
          fontSize: 13,
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Home color={color} size={24} />,
        }}
      />

      <Tabs.Screen
        name="stats"
        options={{
          title: "Progress",
          tabBarIcon: ({ color, size }) => (
            <LineChart color={color} size={24} />
          ),
        }}
      />

      <Tabs.Screen
        name="achievements"
        options={{
          title: "Achievements",
          tabBarIcon: ({ color, size }) => <Trophy color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
