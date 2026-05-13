import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";
import { useAuth } from "context/AuthContext";
import { useTheme } from "context/ThemeContext";
import { RootStackParamList } from "routes/navigation";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type UpdateProfileNavigationProp = NativeStackNavigationProp<RootStackParamList, "UpdateProfile">;

export default function UpdateProfile() {
  const navigation = useNavigation<UpdateProfileNavigationProp>();
  const { employeeId, pin, updateAuthData } = useAuth(); 
  const { colors } = useTheme();

  const [newEmployeeId, setNewEmployeeId] = useState(employeeId || "");
  const [currentPin, setCurrentPin] = useState(pin || "");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");


  const [showCurrentPin, setShowCurrentPin] = useState(false);
  const [showNewPin, setShowNewPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);

  const handleUpdate = () => {

  if (!newEmployeeId.trim()) {
    Alert.alert("Error", "Employee ID cannot be empty.");
    return;
  }

  if (!currentPin.trim()) {
    Alert.alert("Error", "Please enter your current PIN.");
    return;
  }
  if (currentPin !== pin) {
    Alert.alert("Error", "Current PIN is incorrect.");
    return;
  }

  if (!newPin.trim()) {
  Alert.alert("Error", "New PIN cannot be empty.");
  return;
}
if (!confirmPin.trim()) {
  Alert.alert("Error", "Please confirm your new PIN.");
  return;
}
if (newPin.length < 6) {
  Alert.alert("Error", "New PIN must be at least 6 digits.");
  return;
}
if (newPin !== confirmPin) {
  Alert.alert("Error", "New PINs do not match.");
  return;
}

  
  updateAuthData({ 
    employeeId: newEmployeeId, 
    pin: newPin ? newPin : pin
  });

  Alert.alert("Success", "Your data has been updated!");
  navigation.goBack();
  };

  const renderPinInput = (
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    showPin: boolean,
    toggleShowPin: () => void,
    placeholder: string
  ) => (
    <View className="mb-4">
      <Text className={`text-base font-semibold mb-1 ${colors.textSecondary}`}>{label}</Text>
      <View className={`flex-row items-center border ${colors.border} rounded-lg p-3`}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={!showPin}
          className={`flex-1 text-base ${colors.text}`}
          placeholder={placeholder}
          keyboardType="numeric"
          placeholderTextColor='#111827'
        />
        <TouchableOpacity onPress={toggleShowPin}>
          <MaterialIcons
            name={showPin ? "visibility" : "visibility-off"}
            size={24}
            color={colors.icon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View className="flex-1 p-5 pt-12" style={{ backgroundColor: colors.background }}>

      <View className="flex-row items-center justify-between mb-4 mt-5">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>Update Info</Text>
        <View className="w-[30px]" />
      </View>

      <View className={`${colors.cardBackground} rounded-xl p-6 shadow-md`}>

        <View className="mb-4">
          <Text className={`text-base font-semibold mb-1 ${colors.textSecondary}`}>Employee ID</Text>
          <TextInput
            value={newEmployeeId}
            onChangeText={setNewEmployeeId}
            className={`border ${colors.border} rounded-lg p-3 text-base ${colors.text}`}
            placeholder="Enter new Employee ID"
            placeholderTextColor={colors.placeholder}
          />
        </View>

        {renderPinInput(
          "Current PIN",
          currentPin,
          setCurrentPin,
          showCurrentPin,
          () => setShowCurrentPin(!showCurrentPin),
          "Enter current PIN"
        )}
     
        {renderPinInput(
          "New PIN",
          newPin,
          setNewPin,
          showNewPin,
          () => setShowNewPin(!showNewPin),
          "Enter new PIN"
        )}

        {renderPinInput(
          "Confirm New PIN",
          confirmPin,
          setConfirmPin,
          showConfirmPin,
          () => setShowConfirmPin(!showConfirmPin),
          "Confirm new PIN"
        )}

        <TouchableOpacity
          onPress={handleUpdate}
          className={`${colors.button} rounded-full py-3 shadow`}
        >
          <Text className={`${colors.text} font-semibold text-center text-base`}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
