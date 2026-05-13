import { useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "context/ThemeContext";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../routes/navigation";

type HomeNavigationProp = NativeStackNavigationProp<RootStackParamList, "Home">;

const topWidgets = [
  { title: "DTR", route: "DTR" as const, iconName: "punch-clock" },
  { title: "Payslip", route: "Payslip" as const, iconName: "attach-money" },
  { title: "Office Order", route: "Office Order" as const, iconName: "description" },
  { title: "Upload Documents", route: "UploadDocuments" as const, iconName: "cloud-upload" },
];

const applyWidgets = [
  { title: "Apply for Pass Slip", route: "PassSlip" as const, iconName: "exit-to-app" },
  { title: "Apply for Overtime", route: "OverTime" as const, iconName: "access-time" },
  { title: "Leave", route: "Leave" as const, iconName: "beach-access" },
  { title: "Apply for Loans/CA", route: "Loans" as const, iconName: "account-balance" },
  { title: "Compensatory Time Off", route: "CompensatoryTimeOff" as const, iconName: "local-offer" },
];

const ads = [
  { title: "Lora", img: require("../../assets/attendance.jpeg") },
  { title: "Aquarite", img: require("../../assets/holiday.png") },
  { title: "Promo 1", img: require("../../assets/attendance.jpeg") },
  { title: "Promo 2", img: require("../../assets/attendance.jpeg") },
];

export default function Home() {
  const navigation = useNavigation<HomeNavigationProp>();
  const { toggleTheme, colors, theme } = useTheme();
  const [showSalary, setShowSalary] = useState(false);
  const adsScrollRef = useRef<ScrollView>(null);
  const [adIndex, setAdIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (adIndex + 1) % ads.length;
      setAdIndex(nextIndex);
      adsScrollRef.current?.scrollTo({
        x: nextIndex * 110,
        animated: true,
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [adIndex]);

  return (
    <View className="flex-1" style={{ backgroundColor: colors.background }}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Theme toggle */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={toggleTheme}
          className="absolute top-10 right-4 p-4 rounded z-50"
        >
          {theme === "light" ? (
            <MaterialIcons name="wb-sunny" size={35} color={colors.icon} />
          ) : (
            <MaterialIcons name="nights-stay" size={35} color={colors.icon} />
          )}
        </TouchableOpacity>

        {/* Header */}
        <View className="absolute top-10 left-4 z-50">
          <Image
            source={require("../../assets/rai_logo.png")}
            className="w-[100px] h-[60px]"
            resizeMode="contain"
          />
          <Text className={`${colors.text} text-2xl mt-1 ml-5`}>Hello Juan!</Text>
        </View>

        {/* Salary Card */}
        <View
          className={`${colors.cardBackground} w-[360px] h-[100px] mt-[130px] mx-auto border-b-0 rounded-t-xl ${colors.border} justify-center px-4`}
        >
          <Text className={`${colors.text} text-[14px]`}>{/* ID #: {employeeId} */}</Text>
          <View className="flex-row items-center justify-center">
            <Text className={`${colors.text} text-[14px] text-center`}>BALANCE</Text>
            <TouchableOpacity onPress={() => setShowSalary(!showSalary)} className="ml-2">
              <MaterialIcons
                name={showSalary ? "visibility" : "visibility-off"}
                size={20}
                color={colors.icon}
              />
            </TouchableOpacity>
          </View>

          <View className="flex-row items-center justify-center mt-1">
            <Text className={`${colors.text} text-2xl font-bold`}>
              {showSalary ? "₱ 123,456.78" : "₱ ****"}
            </Text>
          </View>
        </View>
{/* Top Widgets */}
<View className={`${colors.background} mx-4 rounded-b-2xl border-b-0 p-4 ${colors.border}`}>
  <View className="flex-row flex-wrap justify-center gap-5">
    {topWidgets.map((item) => (
      <TouchableOpacity
        activeOpacity={0.9}
        key={item.route}
        className={`w-[70px] h-[70px] rounded-xl flex justify-center items-center ${colors.iconBackground} ${colors.border}`}
        onPress={() => {
          switch (item.route) {
            case "DTR":
              navigation.navigate("DTR", {}); // optional params
              break;
            case "Payslip":
              navigation.navigate("Payslip");
              break;
            case "Office Order":
              navigation.navigate("Office Order");
              break;
            case "UploadDocuments":
              navigation.navigate("UploadDocuments");
              break;
          }
        }}
      >
        <MaterialIcons
          name={item.iconName as any}
          size={25}
          color={colors.icon}
        />
        <Text className={`${colors.text} text-[10px] font-bold text-center`}>
          {item.title}
        </Text>
      </TouchableOpacity>
    ))}
  </View>

  {/* Apply Section */}
  <View className="flex-row items-center my-5">
    <View className="flex-1 h-[3px] bg-gray-400" />
    <Text className={`${colors.text} mx-4 text-base font-bold`}>Apply</Text>
    <View className="flex-1 h-[3px] bg-gray-400" />
  </View>

  <View className="flex-row flex-wrap justify-center gap-5">
    {applyWidgets.map((item) => (
      <TouchableOpacity
        key={item.route}
        activeOpacity={0.7}
        className={`w-[70px] h-[70px] rounded-2xl flex justify-center items-center ${colors.iconBackground} ${colors.border}`}
        onPress={() => {
          switch (item.route) {
            case "PassSlip":
              navigation.navigate("PassSlip");
              break;
            case "OverTime":
              navigation.navigate("OverTime");
              break;
            case "Leave":
              navigation.navigate("Leave");
              break;
            case "Loans":
              navigation.navigate("Loans");
              break;
            case "CompensatoryTimeOff":
              navigation.navigate("CompensatoryTimeOff");
              break;
          }
        }}
      >
        <MaterialIcons
          name={item.iconName as any}
          size={25}
          color={colors.icon}
        />
        <Text className={`${colors.text} text-[10px] font-bold text-center`}>
          {item.title}
        </Text>
      </TouchableOpacity>
        ))}
      </View>
    </View>

 
        <View className={`h-auto mx-4 mt-1 rounded-2xl ${colors.border} ${colors.surface}`}>
          <View
            className={`rounded-t-xl flex-row items-center px-4 py-3 w-full ${
              theme === "light" ? "bg-orange-500" : "bg-orange-600"
            }`}
          >
            <MaterialIcons name="campaign" size={24} color={colors.icon} className="mr-2" />
            <Text className={`${colors.text} font-bold text-lg uppercase`}>Announcement</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} pagingEnabled className="px-4 py-4">
            <View className={`w-[320px] h-[320px] rounded-lg p-2 ${colors.cardBackground} ${colors.border} mb-4 mr-10 ml-3`}>
              <Image
                source={require("../../assets/attendance.jpeg")}
                className="w-full h-[180px] rounded-lg mb-3"
                resizeMode="cover"
              />
              <Text className={`${colors.text} font-semibold text-base mb-1`}>New Attendance Policy</Text>
              <Text className={`${colors.text} text-sm`}>
                Effective from September 2025. Please review and follow the updated attendance guidelines.
              </Text>
            </View>

            <View className={`w-[320px] h-[320px] rounded-lg p-3 ${colors.cardBackground} ${colors.border} mb-4 mr-10`}>
              <Image
                source={require("../../assets/holiday.png")}
                className="w-full h-[180px] rounded-lg mb-3"
                resizeMode="cover"
              />
              <Text className={`${colors.text} font-semibold text-base mb-1`}>Holiday Schedule</Text>
              <Text className={`${colors.text} text-sm`}>
                Here's the updated holiday schedule for Q4. Please plan your leaves accordingly.
              </Text>
            </View>
          </ScrollView>
        </View>

        <View className={`h-auto mx-4 mt-5 rounded-2xl ${colors.border} ${colors.surface}`}>
          <View
            className={`rounded-t-xl flex-row items-center px-4 py-2 w-full ${
              theme === "light" ? "bg-orange-500" : "bg-orange-600"
            }`}
          >
            <MaterialIcons name="local-offer" size={20} color={colors.icon} />
            <Text className={`${colors.text} font-bold text-base uppercase ml-2`}>Advertisement</Text>
          </View>

          <ScrollView
            ref={adsScrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={110}
            decelerationRate="fast"
            className="px-3 py-3"
          >
            {ads.map((ad, index) => (
              <TouchableOpacity
                key={index}
                className={`w-[100px] h-[100px] rounded-lg p-2 ${colors.cardBackground} ${colors.border} mb-3 mr-4`}
              >
                <Image source={ad.img} className="w-full h-[60px] rounded-lg mb-2" resizeMode="cover" />
                <Text className={`${colors.text} font-semibold text-xs text-center`} numberOfLines={1}>
                  {ad.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      <View
        className={`absolute bottom-0 w-full h-16 ${colors.iconBackground} ${colors.border} flex-row items-center justify-between px-3`}
      >
        <TouchableOpacity className="flex-1 items-center justify-center">
          <MaterialIcons name="home" size={30} color={colors.icon} />
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center justify-center" onPress={() => navigation.navigate("Notifications")}>
          <MaterialIcons name="notifications" size={30} color={colors.icon} />
        </TouchableOpacity>

        <View className="w-[90px]" />

        <TouchableOpacity className="flex-1 items-center justify-center" onPress={() => navigation.navigate("Message")}>
          <MaterialIcons name="chat" size={30} color={colors.icon} />
        </TouchableOpacity>
        <TouchableOpacity className="flex-1 items-center justify-center" onPress={() => navigation.navigate("Profile")}>
          <MaterialIcons name="person" size={30} color={colors.icon} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        className={`absolute bottom-5 self-center w-[80px] h-[80px] rounded-full flex justify-center items-center ${colors.cameraButtonBg} ${colors.border}`}
        onPress={() => navigation.navigate("Camera")}
      >
        <MaterialIcons name="camera-alt" size={30} color={colors.icon} />
      </TouchableOpacity>
    </View>
  );
}
