import { View, Text, TouchableOpacity, FlatList,  Alert } from 'react-native';
import { useState } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from 'context/ThemeContext';
import * as Calendar from 'expo-calendar';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from 'routes/navigation';

type OfficeOrdersNavigationProp = NativeStackNavigationProp<RootStackParamList, "Office Order">;

interface OfficeOrderItem {
  id: string;
  title: string;
  issuedDate: string;
  issuedBy: string;
  date: string;
  content: string;
}

const sampleOrders: OfficeOrderItem[] = [
  {
    id: '1',
    title: 'New Attendance Policy',
    issuedDate: '2025-08-18',
    issuedBy: 'HR Department',
    date: '2025-08-26',
    content: 'All employees must clock in by 9:00 AM starting next month.',
  },
  {
    id: '2',
    title: 'Office Renovation Notice',
    issuedDate: '2025-08-10',
    issuedBy: 'Admin Department',
    date: '2025-08-24',
    content: 'Renovation will start in the main lobby from August 20 to September 5.',
  },
];

export default function OfficeOrders() {
  const [orders] = useState<OfficeOrderItem[]>(sampleOrders);
  const navigation = useNavigation<OfficeOrdersNavigationProp>();
  const { colors } = useTheme();



  const renderItem = ({ item }: { item: OfficeOrderItem }) => (
  <View className={`${colors.card} p-4 rounded-xl mb-3   mt-5 ${colors.border}`}>
    <View className="flex-row justify-between">
      <Text className={`${colors.text} text-lg font-bold`}>{item.title}</Text>
      <Text className={`${colors.text} text-sm font-bold`}>{item.issuedDate}</Text>
    </View>
    <Text className={`${colors.text} mt-1`}>Issued by: {item.issuedBy}</Text>
    <Text className={`${colors.text} mt-1`}>Date: {item.date}</Text>
    <Text className={`${colors.text} mt-2`}>{item.content}</Text>

    <TouchableOpacity
      className={`w-40 self-center mt-3 p-2 rounded  ${colors.border} ${colors.button}`}
      onPress={() => addOrderToCalendar(item)}
      activeOpacity={0.7}
    >
      <Text className={`${colors.text} text-center font-bold`}>Add to Calendar</Text>
    </TouchableOpacity>
  </View>
);


  async function getDefaultCalendarId() {
    const {status} = await Calendar.requestCalendarPermissionsAsync();
    if(status !== 'granted' ){
      Alert.alert("Permission denied", "Calendar access is denied");
      return null;
    }
    const calendars = await Calendar.getCalendarsAsync();
    const defaultCalendar = calendars.find(c => c.allowsModifications);
    return defaultCalendar?.id ?? null;
  }

   async function addOrderToCalendar(order : OfficeOrderItem){
    const calendarId = await getDefaultCalendarId();
    if(!calendarId) return;

    const eventDate = new Date(order.date);
    const endDate = new Date(eventDate);
    endDate.setHours(endDate.getHours() + 1);
   
    await Calendar.createEventAsync(calendarId, {
      title: order.title,
      startDate: eventDate,
      endDate: endDate,
    notes: order.content,
    location: "Office",
    timeZone: "GMT+8",
  });

  Alert.alert("Added to Calendar", `${order.title} has been added!`);
}
    

  return (
    <View className="flex-1  p-5 pt-12"
        style={{ backgroundColor: colors.background }}
    >
     
      <View className="flex-row items-center justify-between mb-4 mt-5">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>Office Order</Text>
        <View className="w-[30px]" />
      </View>

      
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}
