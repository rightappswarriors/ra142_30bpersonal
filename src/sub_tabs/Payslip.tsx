import { View, Text, Animated, TouchableOpacity, FlatList, Modal } from 'react-native';
import { useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from 'context/ThemeContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from 'routes/navigation';

type PayslipNavigationProp = NativeStackNavigationProp<RootStackParamList, "Payslip">;

type PayslipRecord = {
  id: string;
  employeeName: string;
  date: string;
  transcation: string;
  paycheck: string;
};

export default function Payslip() {
  const historyCheck: PayslipRecord[] = [
    { id: '1', employeeName: 'xxxxx', date: '2025-08-01', transcation: 'Paycheck', paycheck: 'K 200.00' },
    { id: '2', employeeName: 'xxxxx', date: '2025-08-05', transcation: 'Paycheck', paycheck: 'K 256.00' },
    { id: '3', employeeName: 'xxxxx', date: '2025-08-08', transcation: 'Loan', paycheck: 'K 500.00' },
  ];
  const [selected, setSelected] = useState<PayslipRecord | null>(null);
  const navigation = useNavigation<PayslipNavigationProp>();
  const { colors, theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const renderItem = ({ item }: { item: PayslipRecord }) => (
     <TouchableOpacity
    onPress={() => {
      console.log("Clicked:", item.id);
      setSelected(item);
      setModalVisible(true);
      
    }}
    className={`${colors.card} rounded-xl p-4  mt-5  ${colors.border}`}
  >
      <Text className={`${colors.text} font-bold`}>Date: {item.date}</Text>
      <Text className={`${colors.text}`}>Transaction: {item.transcation}</Text>
      <Text className={`${colors.text}`}>Paycheck: {item.paycheck}</Text>
      </TouchableOpacity>
 
  );

 

  return (
   <View className="flex-1  p-5 pt-12"
        style={{ backgroundColor: colors.background }}
    >
     
      <View className="flex-row items-center justify-between mb-4 mt-5">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>Paycheck</Text>
        <View className="w-[30px]" />
      </View>


      <FlatList<PayslipRecord>
        data={historyCheck}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
      />

    <Modal
      visible={modalVisible}
      animationType="fade"
      transparent={true}
      onRequestClose={() => setModalVisible(false)}
    >
  <View
    className="flex-1 justify-center items-center"
    style={{ backgroundColor: colors.overlay }} 
  >
    <View
            className="w-80 rounded-xl p-5"
            style={{
              backgroundColor: theme === 'light' ? '#f3f4f6' : 'rgba(30,30,30,0.95)',
              borderColor: colors.border,
            }}
          >
      {selected && (
        <>
          <Text className={`${colors.text} text-xl font-bold mb-2`}>
            Payslip Details
          </Text>
          <Text className={`${colors.text}`}>Name: {selected.employeeName}</Text>
          <Text className={`${colors.text}`}>Received Date: {selected.date}</Text>
          <Text className={`${colors.text}`}>Transaction: {selected.transcation}</Text>
          <Text className={`${colors.text}`}>Paycheck: {selected.paycheck}</Text>
        </>
      )}
      <TouchableOpacity
        className="mt-5 p-3 rounded-xl bg-blue-600"
        onPress={() => setModalVisible(false)}
        
      >
        <Text className="text-white text-center font-bold">Close</Text>
      </TouchableOpacity>
    </View>
      </View>
    </Modal>

    </View>
  );
}

