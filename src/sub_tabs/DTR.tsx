import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from 'context/ThemeContext';
import { RootStackParamList } from '../../routes/navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Toast from "react-native-toast-message";


type DTRNavigationProp = NativeStackNavigationProp<RootStackParamList, 'DTR'>;

type DTRRouteProp = RouteProp<RootStackParamList, 'DTR'>;

type DTRRecord = {
  date: string;
  amIn: string;
  amOut: string;
  pmIn: string;
  pmOut: string;
  hrs: string;
  mins: string;
};

const getDaysInMonth = (month: number, year: number): number => {
  return new Date(year, month, 0).getDate();
};

export default function DTR() {
  const today = new Date();
  const month = today.getMonth() + 1;
  const year = today.getFullYear();
  const daysInMonth = getDaysInMonth(month, year);
  const startDay = today.getDate();

  const navigation = useNavigation<DTRNavigationProp>();
  const route = useRoute<DTRRouteProp>();
  const { colors } = useTheme();
  const { action, time, photo } = route.params ?? {};

  const [rows, setRows] = useState<DTRRecord[]>(() =>
    Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const fullDate = new Date(year, month - 1, day).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });

      return {
        date: fullDate,
        amIn: '',
        amOut: '',
        pmIn: '',
        pmOut: '',
        hrs: '',
        mins: '',
      };
    })
  );

  useEffect(() => {
    if (action && time) {
      setRows((prevRows) => {
        const newRows = [...prevRows];
        const todayIndex = startDay - 1;
        const currentDate = newRows[todayIndex].date;

        if (action === "in") {
          if (!newRows[todayIndex].amIn) {
            newRows[todayIndex].amIn = time;
          } else {
            newRows[todayIndex].pmIn = time;
          }

          Toast.show({
            type: "success",
            text1: "🕒 Time In Recorded",
            text2: `You timed in on ${currentDate} at ${time}`,
          });
        } else if (action === "out") {
          if (!newRows[todayIndex].amOut) {
            newRows[todayIndex].amOut = time;
          } else {
            newRows[todayIndex].pmOut = time;
          }

          Toast.show({
            type: "info",
            text1: "📤 Time Out Recorded",
            text2: `You timed out on ${currentDate} at ${time}`,
          });
        }

        return newRows;
      });

      const timer = setTimeout(() => {
        navigation.navigate("Home");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [action, time, startDay]);

  return (
    <View className="flex-1 p-5 pt-12" style={{ backgroundColor: colors.background }}>
      <View className="flex-row items-center justify-between mb-4 mt-5">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>DTR</Text>
        <View className="w-[30px]" />
      </View>

      <ScrollView
        className={`${colors.surface} flex-1 px-4 pt-8 rounded-2xl`}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View className={`border p-3 mb-4 rounded-md ${colors.card} ${colors.border}`}>
          <View className="flex-row items-center mb-2">
            <View className="w-[60px] h-[60px] bg-gray-200 items-center justify-center border border-black">
              <Text className="text-[8px] text-center">COMPANY LOGO</Text>
            </View>
            <View className="ml-2">
              <Text className={`font-bold text-sm ${colors.text}`}>COMPANY NAME</Text>
              <Text className={`text-xs ${colors.text}`}>DEPARTMENT</Text>
            </View>
          </View>

          <Text className={`text-xs ${colors.text}`}>Employee ID: ###</Text>
          <Text className={`text-xs font-bold mb-2 ${colors.text}`}>Name: BAI SCRIPT</Text>

          <Text className={`text-xs font-bold ${colors.text}`}>SCHEDULE</Text>
          <View className="flex-row justify-between mt-1">
            <View>
              <Text className={`text-xs ${colors.text}`}>AM IN: 7:30</Text>
              <Text className={`text-xs ${colors.text}`}>AM OUT: 12:00</Text>
            </View>
            <View>
              <Text className={`text-xs ${colors.text}`}>PM IN: 1:00</Text>
              <Text className={`text-xs ${colors.text}`}>PM OUT: 4:30</Text>
            </View>
          </View>
        </View>


        <View className={`border rounded-md w-full ${colors.card} ${colors.border}`}>
          <View className={`flex-row border-b ${colors.border}`}>
            <Text className={`text-[10px] font-bold text-center border-r p-1 w-[90px] ${colors.text} ${colors.border}`}>DATE</Text>

            <View className={`border-r w-[100px] ${colors.border}`}>
              <Text className={`text-[10px] font-bold text-center border-b ${colors.border} ${colors.text}`}>AM</Text>
              <View className="flex-row">
                <Text className={`text-[10px] font-bold text-center border-r flex-1 ${colors.border} ${colors.text}`}>IN</Text>
                <Text className={`text-[10px] font-bold text-center flex-1 ${colors.text}`}>OUT</Text>
              </View>
            </View>

            <View className={`border-r w-[100px] ${colors.border}`}>
              <Text className={`text-[10px] font-bold text-center border-b ${colors.border} ${colors.text}`}>PM</Text>
              <View className="flex-row">
                <Text className={`text-[10px] font-bold text-center border-r flex-1 ${colors.border} ${colors.text}`}>IN</Text>
                <Text className={`text-[10px] font-bold text-center flex-1 ${colors.text}`}>OUT</Text>
              </View>
            </View>

            <View className="flex-1">
              <Text className={`text-[10px] font-bold text-center border-b ${colors.border} ${colors.text}`}>UNDER TIME</Text>
              <View className="flex-row">
                <Text className={`text-[10px] font-bold text-center border-r flex-1 ${colors.border} ${colors.text}`}>HRS</Text>
                <Text className={`text-[10px] font-bold text-center flex-1 ${colors.text}`}>MINS</Text>
              </View>
            </View>
          </View>

          {/* Table Rows */}
          {rows.map((row, idx) => (
            <View key={idx} className={`flex-row border-b ${colors.border}`}>
              <Text className={`text-[10px] text-center border-r p-1 w-[90px] ${colors.border} ${colors.text}`}>{row.date}</Text>

              <View className={`flex-row border-r w-[100px] ${colors.border} ${colors.text}`}>
                <Text className={`text-[10px] text-center border-r border-black flex-1 ${colors.border} ${colors.text}`}>{row.amIn}</Text>
                <Text className={`text-[10px] text-center flex-1 ${colors.text}`}>{row.amOut}</Text>
              </View>

              <View className={`flex-row border-r w-[100px] ${colors.border} ${colors.text}`}>
                <Text className={`text-[10px] text-center border-r border-black flex-1 ${colors.border} ${colors.text}`}>{row.pmIn}</Text>
                <Text className={`text-[10px] text-center flex-1 ${colors.text}`}>{row.pmOut}</Text>
              </View>

              <View className="flex-row flex-1">
                <Text className={`text-[10px] text-center border-r flex-1 ${colors.border}`}>{row.hrs}</Text>
                <Text className={`text-[10px] text-center flex-1 ${colors.text}`}>{row.mins}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
