import { View, Text, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "context/AuthContext";
import { useTheme } from "context/ThemeContext";
import { RootStackParamList } from "routes/navigation";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type ProfileNavigationProp = NativeStackNavigationProp<RootStackParamList, "Profile">;

export default function Profile() {
  const navigation = useNavigation<ProfileNavigationProp>();
  const { employeeId, logout } = useAuth();
  const { colors } = useTheme();

  return (
    <View className="flex-1  p-5 pt-12"
        style={{ backgroundColor: colors.background }}
    >
     
      <View className="flex-row items-center justify-between mb-4 mt-5">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>Basic Profile Info</Text>
        <View className="w-[30px]" />
      </View>

   
      <View className={`${colors.cardBackground} rounded-xl ${colors.border} p-6 shadow-md mt-10`}>
  
        <View className="items-center mb-4">
          <View className={`w-40 h-40 ${colors.card} rounded-full justify-center items-center`}>
            <MaterialIcons name="person" size={100} color={colors.icon} />
          </View>

          <TouchableOpacity className={`${colors.button} px-6 py-3 mt-4 rounded-full shadow`}
          onPress={() => navigation.navigate("UpdateProfile")}
          >
            <Text className="text-white font-semibold text-base">Update Personal Data Sheet</Text>
            
          </TouchableOpacity>
        </View>

        
        <View className="space-y-4">
          {[
            { label: "Name", value: "John Doe" },
            { label: "Employee ID", value: employeeId || "N/A" },
            { label: "Position", value: "Marketing Manager" },
            { label: "Company", value: "RAI" },
            { label: "Birthday", value: "January 08, 1994" },
            { label: "Gender", value: "Male" },
            { label: "Contact #", value: "09223954701" },
            { label: "Email", value: "john.doe@gmail.com" },
          ].map((item, index) => (
            <View className="flex-row" key={index}>
              <Text className={`font-bold text-[16px] w-[120px] ${colors.textSecondary}`}>{item.label}:</Text>
              <Text className={`text-[16px] flex-1 ${colors.textSecondary}`}>{item.value}</Text>
            </View>
          ))}
        </View>

      
        <TouchableOpacity
          className="mt-8 flex-row items-center justify-between px-4 py-3 border-t border-blue-200"
           onPress={() => {
            logout();
            navigation.navigate("Login" as never);
          }}
        >
          <Text className="text-red-600 font-bold text-base">Logout</Text>
          <MaterialIcons name="arrow-forward-ios" size={20} color="red" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
