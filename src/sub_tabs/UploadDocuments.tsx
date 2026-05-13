import React, { useState } from "react";
import { View, Text, Pressable, TouchableOpacity } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { useTheme } from "context/ThemeContext";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "routes/navigation";

type UploadDocumentsNavigationProp = NativeStackNavigationProp<RootStackParamList, "UploadDocuments">;

type PickedFile = {
  name: string;
  uri: string;
  size?: number;
  mimeType?: string;
};

export default function UploadDocuments() {
  const [file, setFile] = useState<PickedFile | null>(null);
  const { colors } = useTheme();
  const navigation = useNavigation<UploadDocumentsNavigationProp>();

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
      });

      if (result.assets && result.assets.length > 0) {
        const picked = result.assets[0];
        setFile({
          name: picked.name,
          uri: picked.uri,
          size: picked.size,
          mimeType: picked.mimeType,
        });
      }
    } catch (error) {
      console.log("Error picking document:", error);
    }
  };

    
  return (
     <View className="flex-1  p-5 pt-12"
        style={{ backgroundColor: colors.background }}
    >
     

      <View className="flex-row items-center justify-between mb-4 mt-5 w-full">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>Upload</Text>
        <View className="w-[30px]" />
      </View>

      <Pressable
        onPress={pickDocument}
        className={`${colors.button} px-6 py-3 rounded-lg justify-center items-center self-center mt-96`}
      >
        <Text className={`${colors.text} font-semibold`}>Select Document</Text>
      </Pressable>

      {file && (
        <View className="mt-6 -100 p-4 rounded-lg w-full">
          <Text className={`${colors.text} font-semibold`}> {file.name}</Text>
          <Text className={`${colors.text} text-xs mt-1`}>
            URI: {file.uri}
          </Text>
          <Text className={`${colors.text} text-xs`}>
            Size: {file.size ?? 0} bytes
          </Text>
          <Text className={`${colors.text} text-xs`}>
            Type: {file.mimeType ?? "unknown"}
          </Text>
        </View>
      )}
    </View>
  );
}
