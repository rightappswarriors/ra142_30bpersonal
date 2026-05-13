import { useRef, useState, useMemo } from 'react';
import { View, Text, TouchableOpacity, FlatList, TextInput, Modal } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from 'context/ThemeContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from 'routes/navigation';

type LeaveNavigationProp = NativeStackNavigationProp<RootStackParamList, "Leave">;

type LeaveOption = {
  label: string;
  value: string;
  limit: string;
};

type LeaveStatus = 'Pending' | 'Approved' | 'Rejected'; 

type LeaveEntry = {
  id: string;
  type: string;
  fromDate: string;
  toDate: string;
  fromTime?: string | null;
  toTime?: string | null;
  halfDay: boolean;
  reason: string;
  status: LeaveStatus;
};

export default function Leave() {
  const [selected, setSelected] = useState<LeaveOption | null>(null);
  const [open, setOpen] = useState(false);
  const { colors, theme } = useTheme();

  const [fromDate, setFromDate] = useState<string | null>(null);
  const [toDate, setToDate] = useState<string | null>(null);
  const [fromTime, setFromTime] = useState<string | null>(null);
  const [toTime, setToTime] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const [halfDay, setHalfDay] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [picking, setPicking] = useState<
    'fromDate' | 'toDate' | 'fromTime' | 'toTime' | null
  >(null);

  const [text, setText] = useState('');

  const [leaveHistory, setLeaveHistory] = useState<LeaveEntry[]>([]);
  const [selectedFilter, setSelectedFilter] = useState<'All' | LeaveStatus>('All');

  const navigation = useNavigation<LeaveNavigationProp>();

  const options: LeaveOption[] = [
    { label: 'Annual / Vacation Leave', value: 'annual', limit: '1 day' },
    { label: 'Sick Leave', value: 'sick', limit: '1 day' },
    { label: 'Maternity Leave', value: 'maternity', limit: '1 day' },
    { label: 'Paternity Leave', value: 'paternity', limit: '1 day' },
    { label: 'Parental Leave', value: 'parent', limit: '1 day' },
    { label: 'Bereavement / Compassionate Leave', value: 'bereavement', limit: '1 day' },
    { label: 'Emergency Leave', value: 'emergency', limit: '1 day' },
    { label: 'Unpaid Leave', value: 'unpaid', limit: '1 day' },
  ];

  const handleConfirm = (date: Date) => {
    if (picking === 'fromDate') setFromDate(date.toISOString().split('T')[0]);
    else if (picking === 'toDate') setToDate(date.toISOString().split('T')[0]);
    else if (picking === 'fromTime')
      setFromTime(date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    else if (picking === 'toTime')
      setToTime(date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

    setShowPicker(false);
    setPicking(null);
  };

  const renderStatusColor = (status: LeaveStatus) => {
    switch (status) {
      case 'Pending': return colors.warning;
      case 'Approved': return colors.success;
      case 'Rejected': return colors.error;
      default: return colors.text;
    }
  };

  const handleSubmitLeave = () => {
    if (!halfDay && !selected) {
      alert('Please select a leave type.');
      return;
    }

    if (!fromDate) {
      alert('Please select a from date.');
      return;
    }

    if (halfDay) {
      if (!fromTime || !toTime) {
        alert('Please select start and end times for half-day leave.');
        return;
      }
    } else {
      if (!toDate) {
        alert('Please select a to date.');
        return;
      }
    }

    if (!text.trim()) {
      alert('Please enter a reason for leave.');
      return;
    }

    setLeaveHistory(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        type: halfDay ? (selected?.value ?? 'halfday') : (selected?.value ?? ''),
        fromDate,
        toDate: halfDay ? fromDate! : toDate!,
        fromTime: halfDay ? fromTime : null,
        toTime: halfDay ? toTime : null,
        halfDay,
        reason: text.trim(),
        status: 'Pending',
      }
        ]);

        setSelected(null);
        setFromDate(null);
        setToDate(null);
        setFromTime(null);
        setToTime(null);
        setHalfDay(false);
        setText('');
        setModalVisible(false);
      };

    const filteredLeaves = useMemo(() => {
      if (selectedFilter === 'All') return leaveHistory;
      return leaveHistory.filter(leave => leave.status === selectedFilter);
    }, [leaveHistory, selectedFilter]);

    

  return (
    <View className="flex-1  p-5 pt-12"
        style={{ backgroundColor: colors.background }}
    >
     
      <View className="flex-row items-center justify-between mb-4 mt-5">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>Leave</Text>
        <View className="w-[30px]" />
      </View>


     
      <View className="flex-row justify-around mb-4 pt-5">
        {['All', 'Pending', 'Approved', 'Rejected'].map((status) => (
          <TouchableOpacity
            activeOpacity={1}
            key={status}
            onPress={() => setSelectedFilter(status as typeof selectedFilter)}
            className={`px-3 py-2 rounded-2xl ${
              selectedFilter === status
                ? colors.button
                : `${colors.card} ${colors.border}`
            }`}
          >
            <Text className={`text-sm ${colors.text} font-semibold`}>
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      
      <FlatList
        data={filteredLeaves}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: filteredLeaves.length === 0 ? 'center' : 'flex-start',
          paddingBottom: 80,
        }}
        ListEmptyComponent={
          <Text className={`text-center ${colors.text}`}>
            No leave submitted.
          </Text>
        }
        renderItem={({ item }) => (
          <View className={`rounded-lg p-3 mb-3  ${colors.card} ${colors.border}`}>
            <View className="flex-row justify-between mb-1">
              <Text className={`font-bold ${colors.text}`}>
                {item.fromDate} {item.halfDay ? '(Half-Day)' : ''}
                {item.halfDay ? '' : ` - ${item.toDate}`}
              </Text>
              <Text className={`font-bold ${renderStatusColor(item.status)}`}>
                {item.status}
              </Text>
            </View>
            <Text className={`${colors.text}`}>Type: {item.type}</Text>
            {item.halfDay && (
              <Text className={`${colors.text}`}>
                Time: {item.fromTime} - {item.toTime}
              </Text>
            )}
            <Text className={`${colors.text}`}>Reason: {item.reason}</Text>
          </View>
        )}
      />

     
      <View className="flex-1 justify-end items-center pb-5">
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className={`w-45 p-4 rounded-xl items-center  ${colors.button} ${colors.border}`}
        >
          <Text className={`${colors.text} font-semibold`}>Apply for Leave</Text>
        </TouchableOpacity>
      </View>


      <Modal
        visible={modalVisible}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center p-4"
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
              Apply for Leave
            </Text>

            <View className="relative w-full mb-4">
          <TouchableOpacity
            activeOpacity={1}
            className={`p-4 rounded-xl items-center shadow-sm ${colors.card} ${colors.border} ${halfDay ? 'opacity-50' : ''}`}
            onPress={() => {
              if (!halfDay) setOpen(!open);
            }}
            disabled={halfDay}
          >
            <Text className={`${colors.text}`}>
              {selected ? `${selected.label} (Limit: ${selected.limit})` : 'Select Leave Type'}
            </Text>
          </TouchableOpacity>

          {open && (
            <View
              className={`absolute top-full left-0 right-0 mt-1 rounded-xl p-2 shadow-sm max-h-60 overflow-hidden z-50 ${colors.card} ${colors.border}`}
            >
              <FlatList
                data={options}
                keyExtractor={(item) => item.value}
                nestedScrollEnabled
                renderItem={({ item }) => (
                  <TouchableOpacity
                    className={`p-3 mb-2 rounded-xl ${colors.card}`}
                    onPress={() => {
                      setSelected(item);
                      setOpen(false);
                    }}
                  >
                    <Text className={colors.text}>{item.label}</Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}
        </View>


           
            <View className="flex-row items-center mb-4 mt-5 ml-3">
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => setHalfDay(!halfDay)}
                className={`w-6 h-6 rounded-full border-2 mr-3 items-center justify-center ${colors.border}`}
              >
                {halfDay && (
                  <View
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: theme === 'dark' ? '#fff' : '#000' }} 
                  />
                )}
              </TouchableOpacity>
              <Text className={`${colors.text} text-lg`}>Half-Day Leave</Text>
            </View>

            <View className="mt-5">

              <View className="flex-row items-center mb-4">
                <TouchableOpacity
                  className="w-12 h-12 bg-gray-800 rounded-xl justify-center items-center mr-3"
                  onPress={() => {
                    setPicking('fromDate');
                    setShowPicker(true);
                  }}
                >
                  <MaterialIcons name="calendar-month" size={35} color="white" />
                </TouchableOpacity>
                <Text className={`${colors.text} text-lg`}>
                  {fromDate ? `From: ${fromDate}` : 'Select From Date'}
                </Text>
              </View>


              {!halfDay && (
                <View className="flex-row items-center mb-4">
                  <TouchableOpacity
                    className="w-12 h-12 bg-gray-800 rounded-xl justify-center items-center mr-3"
                    onPress={() => {
                      setPicking('toDate');
                      setShowPicker(true);
                    }}
                  >
                    <MaterialIcons name="calendar-month" size={35} color="white" />
                  </TouchableOpacity>
                  <Text className={`${colors.text} text-lg`}>
                    {toDate ? `To: ${toDate}` : 'Select To Date'}
                  </Text>
                </View>
              )}
            </View>

            
            {halfDay && (
              <View className="mt-3">
                <View className="flex-row items-center mb-4">
                  <TouchableOpacity
                    className="w-12 h-12 bg-gray-800 rounded-xl justify-center items-center mr-3"
                    onPress={() => {
                      setPicking('fromTime');
                      setShowPicker(true);
                    }}
                  >
                    <MaterialIcons name="access-time" size={30} color="white" />
                  </TouchableOpacity>
                  <Text className={`${colors.text} text-lg`}>
                    {fromTime ? `Start Time: ${fromTime}` : 'Select Start Time'}
                  </Text>
                </View>

                <View className="flex-row items-center mb-4">
                  <TouchableOpacity
                    className="w-12 h-12 bg-gray-800 rounded-xl justify-center items-center mr-3"
                    onPress={() => {
                      setPicking('toTime');
                      setShowPicker(true);
                    }}
                  >
                    <MaterialIcons name="access-time" size={30} color="white" />
                  </TouchableOpacity>
                  <Text className={`${colors.text} text-lg`}>
                    {toTime ? `End Time: ${toTime}` : 'Select End Time'}
                  </Text>
                </View>
              </View>
            )}

            <Text className={`font-bold text-xl text-center mb-2 ${colors.text}`}>Reason:</Text>
            <TextInput
              className={`rounded-xl p-3 text-center h-24 text-lg mb-5  ${colors.card} ${colors.border} ${colors.text}`}
              placeholder ="Type the reason for leave"
              value={text}
              onChangeText={setText}
              placeholderTextColor={colors.placeholder}
              multiline
            />
            <View className="flex-row justify-between">
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                className={`flex-1 py-3 mr-2 rounded-xl items-center ${colors.button}`}
              >
                <Text className={`${colors.text} font-semibold`}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleSubmitLeave}
                className={`flex-1 py-3 ml-2 rounded-xl items-center ${colors.button}`}
              >
                <Text className={`${colors.text} font-semibold`}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
          <DateTimePickerModal
            isVisible={showPicker}
            mode={picking === 'fromTime' || picking === 'toTime' ? 'time' : 'date'}
            onConfirm={handleConfirm}
            onCancel={() => setShowPicker(false)}
          />
        </View>
      </Modal>
    </View>
  );
}
