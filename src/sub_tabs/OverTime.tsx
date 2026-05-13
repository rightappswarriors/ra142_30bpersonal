import { View, Text, TouchableOpacity, TextInput, Modal, FlatList, } from 'react-native';
import { useState, useMemo } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from 'context/ThemeContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from 'routes/navigation';

type OverTimeNavigationProp = NativeStackNavigationProp<RootStackParamList, "OverTime">;

type OvertimeEntry = {
  id: string;
  otDate: string;
  fromTime: string;
  toTime: string;
  totalHours: string;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Completed';
};

export default function OverTime() {
  const [otDate, setOtDate] = useState<string | null>(null);
  const [fromTime, setFromTime] = useState<string | null>(null);
  const [toTime, setToTime] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const [showPicker, setShowPicker] = useState(false);
  const [picking, setPicking] = useState<'otDate' | 'fromTime' | 'toTime' | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [overtimeHistory, setOvertimeHistory] = useState<OvertimeEntry[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Pending' | 'Approved' | 'Rejected' | 'Completed'>('All');

  const { colors, theme } = useTheme();
  const navigation = useNavigation<OverTimeNavigationProp>();

  const totalHours = useMemo(() => {
    if (!fromTime || !toTime) return null;
    const [fromH, fromM] = fromTime.split(':').map(Number);
    const [toH, toM] = toTime.split(':').map(Number);
    let start = new Date();
    start.setHours(fromH, fromM, 0, 0);
    let end = new Date();
    end.setHours(toH, toM, 0, 0);
    let diff = (end.getTime() - start.getTime()) / 60000;
    if (diff < 0) diff += 24 * 60;
    const hours = Math.floor(diff / 60);
    const minutes = diff % 60;
    return `${hours}h ${minutes}m`;
  }, [fromTime, toTime]);

  const filteredOvertime = useMemo(() => {
    if (selectedFilter === 'All') return overtimeHistory;
    return overtimeHistory.filter(item => item.status === selectedFilter);
  }, [overtimeHistory, selectedFilter]);

  const handleConfirm = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    if (picking === 'otDate') setOtDate(date.toISOString().split('T')[0]);
    else if (picking === 'fromTime') setFromTime(`${hours}:${minutes}`);
    else if (picking === 'toTime') setToTime(`${hours}:${minutes}`);
    setShowPicker(false);
    setPicking(null);
  };


  const handleSubmit = () => {
    if (!otDate || !fromTime || !toTime || !reason.trim()) {
      alert('Please fill in all fields.');
      return;
    }
    setOvertimeHistory(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        otDate,
        fromTime,
        toTime,
        totalHours: totalHours ?? '',
        reason,
        status: 'Pending',
      },
    ]);
    setOtDate(null);
    setFromTime(null);
    setToTime(null);
    setReason('');
    setModalVisible(false);
  };

  const renderStatusColor = (status: OvertimeEntry['status']) => {
    switch (status) {
      case 'Pending':
        return colors.warning;
      case 'Approved':
        return colors.success;
      case 'Rejected':
        return colors.error;
      case 'Completed':
        return colors.text;
      default:
        return colors.text;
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
        <Text className={`text-xl font-bold ${colors.text}`}>OverTime</Text>
        <View className="w-[30px]" />
      </View>


      
      <View className="flex-row justify-around mb-4 pt-5">
        {['All', 'Pending', 'Approved', 'Rejected', 'Completed'].map((status) => (
          <TouchableOpacity
            activeOpacity={1}
            key={status}
            onPress={() => setSelectedFilter(status as typeof selectedFilter)}
            className={`px-3 py-2 rounded-full ${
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
        data={filteredOvertime}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: filteredOvertime.length === 0 ? 'center' : 'flex-start',
          paddingBottom: 80,
        }}
        ListEmptyComponent={
          <Text className={`text-center ${colors.text}`}>
            No overtime submitted.
          </Text>
        }
        renderItem={({ item }) => (
          <View className={`rounded-lg p-3 mb-3  ${colors.card} ${colors.border}`}>
            <View className="flex-row justify-between mb-1">
              <Text className={`font-bold ${colors.text}`}>{item.otDate}</Text>
              <Text className={`font-bold ${renderStatusColor(item.status)}`}>
                {item.status}
              </Text>
            </View>
            <Text className={`${colors.text}`}>Time: {item.fromTime} - {item.toTime}</Text>
            <Text className={`${colors.text}`}>{item.reason}</Text>
          </View>
        )}
      />

      <View className="flex-1 justify-end items-center pb-5">
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className={`w-45 p-4 rounded-xl items-center  ${colors.button} ${colors.border}`}
        >
          <Text className={`${colors.text} font-semibold`}>Apply for Overtime</Text>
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
              Apply for Overtime
            </Text>

            <TouchableOpacity
              onPress={() => {
                setPicking('otDate');
                setShowPicker(true);
              }}
              className="flex-row items-center mb-4"
            >
              <MaterialIcons name="calendar-month" size={30} color={colors.icon} />
              <Text className={`ml-3 text-lg ${colors.text}`}>
                {otDate ? `Date: ${otDate}` : 'Select Overtime Date'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setPicking('fromTime');
                setShowPicker(true);
              }}
              className="flex-row items-center mb-4"
            >
              <MaterialIcons name="access-time" size={30} color={colors.icon} />
              <Text className={`ml-3 text-lg ${colors.text}`}>
                {fromTime ? `From: ${fromTime}` : 'Select Start Time'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                setPicking('toTime');
                setShowPicker(true);
              }}
              className="flex-row items-center mb-4"
            >
              <MaterialIcons name="access-time" size={30} color={colors.icon} />
              <Text className={`ml-3 text-lg ${colors.text}`}>
                {toTime ? `To: ${toTime}` : 'Select End Time'}
              </Text>
            </TouchableOpacity>

            {totalHours && (
              <Text className={`text-lg font-semibold mb-3 ${colors.text}`}>
                Total: {totalHours}
              </Text>
            )}

            <TextInput
              className={`rounded-xl p-3 text-base  h-24 mb-4 ${colors.text} ${colors.card} ${colors.border}`}
              placeholder="Reason for Overtime"
              placeholderTextColor={colors.placeholder}
              value={reason}
              onChangeText={setReason}
              multiline
            />

            <View className="flex-row justify-between">
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                className={`flex-1 py-3 ml-2 ${colors.button} rounded-xl items-center`}
              >
                <Text className={`${colors.text}`}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSubmit}
                className={`flex-1 py-3 ml-2 ${colors.button} rounded-xl items-center`}
              >
                <Text className={`${colors.text}`}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <DateTimePickerModal
        isVisible={showPicker}
        mode={picking === 'otDate' ? 'date' : 'time'}
        onConfirm={handleConfirm}
        onCancel={() => setShowPicker(false)}
      />
    </View>
  );
}
