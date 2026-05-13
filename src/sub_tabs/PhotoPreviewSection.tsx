import { View, Image, TouchableOpacity, Text } from 'react-native';
import { Fontisto, MaterialIcons } from '@expo/vector-icons';
import { CameraCapturedPicture } from 'expo-camera';
import { useTheme } from 'context/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../routes/navigation';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'DTR'>;

const PhotoPreviewSection = ({
  photo,
  handleRetakePhoto,
  latitude,
  longitude,
  currentTime,
  timeIn,
  timeOut,
  lastAction,
}: {
  photo: CameraCapturedPicture;
  handleRetakePhoto: () => void;
  latitude?: number;
  longitude?: number;
  currentTime?: string;
  timeIn?: string;
  timeOut?: string;
  lastAction?: 'timeIn' | 'timeOut' | null;
}) => {
  const { colors } = useTheme();
  const navigation = useNavigation<NavigationProp>(); 

  return (
    <View
      className={`flex-1 items-center justify-center`}
      style={{ backgroundColor: colors.backgroundHex }}
    >
      <View className={`rounded-2xl p-1 w-[95%] h-[55%] items-center justify-center ${colors.card}`}>
        <Image
          className="w-[95%] h-[75%] rounded-xl"
          source={{ uri: 'data:image/jpg;base64,' + photo.base64 }}
        />
      </View>

      {(latitude !== undefined && longitude !== undefined) && (
        <View className="mt-2.5 items-center">
          <Text className={`text-base ${colors.text}`}>Latitude: {latitude}</Text>
          <Text className={`text-base ${colors.text}`}>Longitude: {longitude}</Text>
        </View>
      )}

      {currentTime && (
        <View className="mt-2.5 items-center">
          <Text className={`text-base ${colors.text}`}>Taken at: {currentTime}</Text>
        </View>
      )}

      {lastAction === 'timeIn' && timeIn && (
        <View className="mt-2.5 items-center">
          <Text className={`text-base ${colors.text}`}>Time In: {timeIn}</Text>
        </View>
      )}

      {lastAction === 'timeOut' && timeOut && (
        <View className="mt-2.5 items-center">
          <Text className={`text-base ${colors.text}`}>Time Out: {timeOut}</Text>
        </View>
      )}

      <View className="mt-4 flex-row justify-center w-full">
        <TouchableOpacity
          className={`rounded-full p-2.5 items-center justify-center mr-10`}
          onPress={handleRetakePhoto}
        >
          <MaterialIcons name="autorenew" size={30} color={colors.icon} />
        </TouchableOpacity>

        <TouchableOpacity
          className={`rounded-xl p-2.5 items-center justify-center ${colors.button}`}
          onPress={() => {
            navigation.navigate('DTR', {
              action: lastAction === 'timeIn' ? 'in' : 'out', 
              time: currentTime,
              photo: photo.base64,
            });
          }}
        >
          <Text className={`text-base font-bold ${colors.text}`}>Confirm</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PhotoPreviewSection;
