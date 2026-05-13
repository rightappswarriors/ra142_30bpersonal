import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Keyboard,
  Animated,
  Platform,
} from "react-native";
import { useTheme } from "context/ThemeContext";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "routes/navigation";

type MessageNavigationProp = NativeStackNavigationProp<RootStackParamList, "Message">;

type Message = {
  id: string;
  text: string;
  sender: "user" | "other";
  timestamp: string;
};

export default function Message() {
  const { colors } = useTheme();
  const navigation = useNavigation<MessageNavigationProp>();
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "Hey there! 👋 How can I help you today?", sender: "other", timestamp: "10:00 AM" },
  ]);
  const [input, setInput] = useState("");

  const flatListRef = useRef<FlatList<Message>>(null);

  const keyboardHeight = useRef(new Animated.Value(0)).current;


  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", (e) => {
      Animated.timing(keyboardHeight, {
        toValue: e.endCoordinates.height,
        duration: 250,
        useNativeDriver: false,
      }).start();
    });
    const hideSub = Keyboard.addListener("keyboardDidHide", () => {
      Animated.timing(keyboardHeight, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }).start();
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: input.trim(),
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    Keyboard.dismiss();

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          text: "Got it! 👍",
          sender: "other",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    }, 1000);
  };

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  return (
    <View className={`flex-1 `}
      style={{ backgroundColor: colors.background }}
    >
      <View className={`flex-row items-center justify-between p-4 border-b`}
        style={{ borderColor: colors.border }}
      >
        <TouchableOpacity
        className="mt-12 mr-5"
          onPress={() => navigation.goBack()}
        >
          <MaterialIcons name="arrow-back" size={28} color={colors.icon} />
        </TouchableOpacity>
        <View className="flex-1 ml-3 mt-12">
          <Text className={`text-lg font-semibold ${colors.text}`}>💬 Chat Support</Text>
          <Text className={`text-xs ${colors.text}`}>Online • Typically replies within a few minutes</Text>
        </View>
        <View className="w-8" />
      </View> 

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className={`my-2 flex-row px-3 ${item.sender === "user" ? "justify-end" : "justify-start"}`}>
            <View className={`rounded-2xl px-3 py-2 max-w-[75%] ${item.sender === "user" ? "bg-blue-500" : `${colors.card} border ${colors.border}`}`}>
              <Text className={`text-sm ${item.sender === "user" ? "text-white" : colors.text}`}>{item.text}</Text>
              <Text className={`text-[10px] mt-1 self-end ${item.sender === "user" ? "text-blue-100" : "text-gray-400"}`}>
                {item.timestamp}
              </Text>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingVertical: 10 }}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      <Animated.View style={{ paddingBottom: keyboardHeight }}>
        <View className={`flex-row items-center p-3 border-t  ${colors.border} ${colors.card}`}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
            placeholderTextColor="#9CA3AF"
            className={`flex-1 px-3 py-2 rounded-full  ${colors.textinput} ${colors.text}`}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <TouchableOpacity onPress={sendMessage} className="ml-2 bg-blue-500 p-3 rounded-full">
            <MaterialIcons name="send" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );
}
