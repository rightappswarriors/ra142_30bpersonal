import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "context/ThemeContext";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "routes/navigation";

type NotificationsNavigationProp = NativeStackNavigationProp<RootStackParamList, "Notifications">;

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
};

export default function Notifications() {
  const { colors } = useTheme();
  const navigation = useNavigation<NotificationsNavigationProp>();
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "🕒 Time In Recorded",
      message: "You timed in at 8:02 AM on October 25, 2025.",
      time: "2 min ago",
      read: false,
    },
    {
      id: "2",
      title: "📤 Time Out Recorded",
      message: "You timed out at 5:05 PM on October 24, 2025.",
      time: "1 day ago",
      read: true,
    },
    {
      id: "3",
      title: "✅ Document Approved",
      message: "Your leave request has been approved.",
      time: "3 days ago",
      read: true,
    },
  ]);

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const renderItem = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      onPress={() => handleMarkAsRead(item.id)}
      className={`flex-row items-start p-4 border-b ${colors.border} ${
        item.read ? "opacity-70" : ""
      }`}
    >
      <MaterialIcons
        name={item.read ? "notifications-none" : "notifications-active"}
        size={24}
        color={item.read ? colors.iconMuted : colors.icon}
      />
      <View className="flex-1 ml-3">
        <Text
          className={`font-semibold text-sm ${
            item.read ? "text-gray-400" : colors.text
          }`}
        >
          {item.title}
        </Text>
        <Text className={`text-xs mt-1 ${colors.text}`}>{item.message}</Text>
        <Text className={`text-[10px] mt-1 text-gray-400`}>{item.time}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View
      className="flex-1 p-5 pt-12"
      style={{ backgroundColor: colors.background }}
    >
      <View className="flex-row items-center justify-between mb-4 mt-5">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>
          Notifications
        </Text>
        <View className="w-[30px]" />
      </View>

      {notifications.length > 0 ? (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View className="flex-1 justify-center items-center">
          <MaterialIcons
            name="notifications-none"
            size={60}
            color={colors.iconMuted}
          />
          <Text className={`mt-3 text-sm ${colors.text}`}>
            No notifications yet.
          </Text>
        </View>
      )}
    </View>
  );
}
