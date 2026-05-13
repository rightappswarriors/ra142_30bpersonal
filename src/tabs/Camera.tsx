import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { useEffect, useRef, useState } from 'react';
import { Button, Text, TouchableOpacity, View, Alert } from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import PhotoPreviewSection from '~/sub_tabs/PhotoPreviewSection';
import * as Location from 'expo-location';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { useTheme } from 'context/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from 'routes/navigation';

type CameraNavigationProp = NativeStackNavigationProp<RootStackParamList, "Camera">;

export default function CameraScreen() {
  const [facing, setFacing] = useState<CameraType>('front');
  const [permission, requestPermission] = useCameraPermissions();
  const [authenticated, setAuthenticated] = useState(false);
  const [authFailed, setAuthFailed] = useState(false);
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [photo, setPhoto] = useState<any>(null);
  const cameraRef = useRef<CameraView | null>(null);
  const [timeIn, setTimeIn] = useState<string | null>(null);
  const [timeOut, setTimeOut] = useState<string | null>(null);
  const [lastAction, setLastAction] = useState<'timeIn' | 'timeOut' | null>(null);

  const navigation = useNavigation<CameraNavigationProp>();
  const { colors } = useTheme();
  
  
  useEffect(() => {
    authenticateUser();
  }, []);

  useEffect(() => {
    async function getCurrentLocation() {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setLocationError('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    }

    getCurrentLocation();
  }, []);

  async function authenticateUser() {
    setAuthFailed(false);
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (!hasHardware || !isEnrolled || supportedTypes.length === 0) {
      Alert.alert('Biometrics not supported or set up on this device');
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({
      promptMessage: 'Authenticate to access the camera',
      fallbackLabel: 'Enter device password',
      cancelLabel: 'Cancel',
      disableDeviceFallback: false,
    });

    if (result.success) {
      setAuthenticated(true);
    } else {
      setAuthFailed(true);
      Alert.alert('Authentication failed', 'You cannot access the camera without authentication.');
    }
  }

  if (!authenticated) {
    return (
      <View
        className={`flex-1 justify-center items-center px-5`}
        style={{ backgroundColor: colors.backgroundHex }}
      >
        <Text
          className={`text-center text-base mb-5 ${colors.textSecondary}`}
         
        >
          Authentication required to access the camera.
        </Text>
        {authFailed && (
          <TouchableOpacity
            onPress={authenticateUser}
            className={`py-3 px-5 border rounded-2xl ${colors.card}`}
            
          >
            <Text
              className={`font-bold text-base  ${colors.text}`}
            >
              Retry Authentication
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View
        className={`flex-1 justify-center items-center px-5`}
        style={{ backgroundColor: colors.backgroundHex }}
      >
        <Text
          className={`text-center text-base mb-5${colors.textSecondary}`}
        >
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="Grant Permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing((current) => (current === 'front' ? 'back' : 'front'));
  }

  const handleTimeIn = async () => {
    if (cameraRef.current) {
      const photoTaken = await cameraRef.current.takePictureAsync({ quality: 1, base64: true });
      const now = new Date().toLocaleString();
      setTimeIn(now);
      setLastAction('timeIn');
      setPhoto(photoTaken);
    }
  };

  const handleTimeOut = async () => {
    if (cameraRef.current) {
      const photoTaken = await cameraRef.current.takePictureAsync({ quality: 1, base64: true });
      const now = new Date().toLocaleString();
      setTimeOut(now);
      setLastAction('timeOut');
      setPhoto(photoTaken);
    }
  };

  const handleRetakePhoto = () => {
    setPhoto(null);
    setLastAction(null);
    setTimeIn(null);
    setTimeOut(null);
  };

  
  if (photo) {
    const currentTime = new Date().toLocaleString();
    return (
      <PhotoPreviewSection
        photo={photo}
        handleRetakePhoto={handleRetakePhoto}
        latitude={location?.coords.latitude}
        longitude={location?.coords.longitude}
        currentTime={currentTime}
        timeIn={timeIn ?? undefined}
        timeOut={timeOut ?? undefined}
        lastAction={lastAction}
      />
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <CameraView style={{ flex: 1, width: '100%' }} facing={facing} ref={cameraRef} />

    <View 
      className="flex-row items-center justify-between px-4 py-3 absolute top-12 left-0 right-0" 
    >
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
      </TouchableOpacity>
      <Text className={`text-xl font-bold ${colors.text}`}>Camera</Text>
      <View style={{ width: 30 }} />
    </View>

    <View className={`absolute bottom-5 left-0 right-0 flex-row justify-evenly items-center mx-5 pb-5 ${colors.border}`}>
      <TouchableOpacity
        className={`flex-1 mx-2 rounded-lg items-center py-3 ${colors.button}`}
        onPress={handleTimeIn}
      >
        <Text className={`text-lg font-bold ${colors.text}`}>
          Time In
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        className={`flex-1 mx-2 rounded-lg items-center py-3 ${colors.button}`}
        onPress={handleTimeOut}
      >
        <Text className={`text-lg font-bold ${colors.text}`}>
          Time Out
        </Text>
      </TouchableOpacity>
    </View>

      <View className={`absolute top-12 right-4 z-10`}>
        <TouchableOpacity
          onPress={toggleCameraFacing}
          className={`p-3 rounded-full items-center justify-center`}
        >
          <FontAwesome5 name="retweet" size={30} color={colors.icon} />
        </TouchableOpacity>
      </View>
    </View>
  );
}
