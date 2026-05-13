import { useState, useRef, useMemo } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from 'context/ThemeContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from 'routes/navigation';

type PassSlipNavigationProp = NativeStackNavigationProp<RootStackParamList, "PassSlip">;

const passSlipOptions = [
  { label: 'Personal Errand', value: 'Personal Errand' as const, icon: 'directions-walk' as const },
  { label: 'Official', value: 'Official' as const, icon: 'business-center' as const },
] as const;

type PassSlipType = typeof passSlipOptions[number]['value'];

type PassSlipEntry = {
  id: string;
  type: PassSlipType;
  date: string;
  timeOut: string;
  timeIn: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Completed';
};

export default function PassSlip() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState<(typeof passSlipOptions)[number] | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [timeOut, setTimeOut] = useState<string | null>(null);
  const [timeIn, setTimeIn] = useState<string | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [picking, setPicking] = useState<'date' | 'timeOut' | 'timeIn' | null>(null);
  const [passSlipHistory, setPassSlipHistory] = useState<PassSlipEntry[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<'All' | PassSlipType>('All');

  const { colors, theme } = useTheme();
  const navigation = useNavigation<PassSlipNavigationProp>();
  

  
  const formatDate = (d: string | null) => (d ? d : 'Select Date');

 
  const formatTime = (t: string | null) => {
    if (!t) return;
    const [hourStr, minuteStr] = t.split(':');
    let hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12;
    if (hour === 0) hour = 12;
    return `${hour}:${minute.toString().padStart(2, '0')} ${ampm}`;
  };

 
  const handleConfirm = (dt: Date) => {
    const hours = dt.getHours().toString().padStart(2, '0');
    const minutes = dt.getMinutes().toString().padStart(2, '0');
    if (picking === 'date') setDate(dt.toISOString().split('T')[0]);
    else if (picking === 'timeOut') setTimeOut(`${hours}:${minutes}`);
    else if (picking === 'timeIn') setTimeIn(`${hours}:${minutes}`);
    setShowPicker(false);
    setPicking(null);
  };

  
  const handleSubmit = () => {
    if (!selectedType || !date || !timeOut || !timeIn) {
      alert('Please fill in all fields.');
      return;
    }
    setPassSlipHistory(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        type: selectedType.value,
        date,
        timeOut,
        timeIn,
        status: 'Pending',
      },
    ]);
   
    setSelectedType(null);
    setDate(null);
    setTimeOut(null);
    setTimeIn(null);
    setModalVisible(false);
  };

  const filteredHistory = useMemo(() => {
    if (selectedFilter === 'All') return passSlipHistory;
    return passSlipHistory.filter((entry) => entry.type === selectedFilter);
  }, [passSlipHistory, selectedFilter]);

  
  const renderStatusColor = (status: PassSlipEntry['status']) => {
    switch (status) {
      case 'Pending': return 'text-yellow-500';
      case 'Approved': return 'text-green-500';
      case 'Rejected': return 'text-red-500';
      case 'Completed': return 'text-gray-500';
      default: return colors.text;
    }
  };

  return (
    <View className="flex-1  p-5 pt-12"
        style={{ backgroundColor: colors.background }}
    >
     
      <View className="flex-row items-center justify-between mb-4 mt-5">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>PassSlip</Text>
        <View className="w-[30px]" />
      </View>



      <View className="flex-row justify-around mb-4 pt-5">
        {['All', 'Personal Errand', 'Official'].map((status) => (
          <TouchableOpacity
            activeOpacity={1}
            key={status}
            onPress={() => setSelectedFilter(status as typeof selectedFilter)}
            className={`px-3 py-2 rounded-2xl ${
              selectedFilter === status 
                ? colors.button
                : `${colors.card}  ${colors.border}`
            }`}
          >
            <Text className={`text-sm ${colors.text} font-semibold`}>
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

     
      <FlatList
        data={filteredHistory}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: filteredHistory.length === 0 ? 'center' : 'flex-start',
          paddingBottom: 80,
        }}
        ListEmptyComponent={
          <Text className={`text-center ${colors.text}`}>
            No pass slip submitted.
          </Text>
        }
        renderItem={({ item }) => (
          <View className={`rounded-lg p-3 mb-3 border ${colors.card} ${colors.border}`}>
            <View className="flex-row justify-between mb-1">
              <Text className={`font-bold ${colors.text}`}>{item.date}</Text>
              <Text className={`font-bold ${renderStatusColor(item.status)}`}>
                {item.status}
              </Text>
            </View>
            <Text className={`${colors.text}`}>Type: {item.type}</Text>
            <Text className={`${colors.text}`}>Time Out: {formatTime(item.timeOut)}</Text>
            <Text className={`${colors.text}`}>Time In: {formatTime(item.timeIn)}</Text>
          </View>
        )}
      />

     
      <View className="flex-1 justify-end items-center pb-5">
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className={`w-45 p-4 rounded-xl items-center  ${colors.button} ${colors.border}`}
        >
          <Text className={`${colors.text} font-semibold`}>Apply for PassSlip</Text>
        </TouchableOpacity>
      </View>


      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View
          className="flex-1 justify-center items-center p-4"
          style={{ backgroundColor: colors.overlay }}
        >
          <View
            className="w-full rounded-xl p-5"
            style={{
              backgroundColor: theme === 'light' ? '#f3f4f6' : 'rgba(30,30,30,0.95)',
              borderColor: colors.border,
            }}
          >
            <Text className={`text-2xl font-bold mb-4 text-center ${colors.text}`}>
              Apply for PassSlip
            </Text>

         
            <Text className={`mb-2 text-lg font-semibold ${colors.text}`}>
              PassSlip Type
            </Text>
            <FlatList
              data={passSlipOptions}
              keyExtractor={(item) => item.value}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => setSelectedType(item)}
                  className={`flex-row items-center p-3 rounded-xl mb-3  ${
                    selectedType?.value === item.value
                      ? colors.button
                      : colors.card + ' ' + colors.border
                  }`}
                >
                  <MaterialIcons
                    name={item.icon}
                    size={28}
                    color={selectedType?.value === item.value ? 'white' : colors.icon}
                  />
                  <Text
                    className={`ml-3 text-lg ${
                      selectedType?.value === item.value ? 'text-white' : colors.text
                    }`}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              onPress={() => {
                setPicking('date');
                setShowPicker(true);
              }}
              className="flex-row items-center mb-4"
            >
              <MaterialIcons name="calendar-month" size={30} color={colors.icon} />
              <Text className={`ml-3 text-lg ${colors.text}`}>
                {formatDate(date)}
              </Text>
            </TouchableOpacity>

         
            <TouchableOpacity
              onPress={() => {
                setPicking('timeOut');
                setShowPicker(true);
              }}
              className="flex-row items-center mb-4"
            >
              <MaterialIcons name="access-time" size={30} color={colors.icon} />
               <Text className={`text-xl  ml-3 ${colors.text}`}>Target Time Out</Text>
               <Text className={`text-lg ${colors.text}`}></Text>
              <Text className={`ml-3 text-lg ${colors.text}`}>
                {formatTime(timeOut)}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setPicking('timeIn');
                setShowPicker(true);
              }}
              className="flex-row items-center mb-6"
            >
              <MaterialIcons name="access-time" size={30} color={colors.icon} />
              <Text className={`text-xl ml-3 ${colors.text}`}>Target Time In:</Text>
              <Text className={`text-lg ${colors.text}`}></Text>
              <Text className={`ml-3 text-lg ${colors.text}`}>
                {formatTime(timeIn)}
              </Text>
            </TouchableOpacity>

          
            <View className="flex-row justify-between">
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                className={`flex-1 py-3 mr-2 rounded-xl items-center ${colors.button}`}
              >
                <Text className={colors.text}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSubmit}
                className={`flex-1 py-3 ml-2 rounded-xl items-center ${colors.button}`}
              >
                <Text className={colors.text}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    
      <DateTimePickerModal
        isVisible={showPicker}
        mode={picking === 'date' ? 'date' : 'time'}
        onConfirm={handleConfirm}
        onCancel={() => setShowPicker(false)}
      />
    </View>
  );
}
