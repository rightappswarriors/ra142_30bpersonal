import { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext'; 
import { useTheme } from 'context/ThemeContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from 'routes/navigation';

type LoginNavigationProp = NativeStackNavigationProp<RootStackParamList, "Login">;

export default function Login() {
  const [text, setText] = useState('');
  const [pin, setPin] = useState('');

  const navigation = useNavigation<LoginNavigationProp>();
  const { login } = useAuth();
  const { colors } = useTheme();

  const handleNumberPress = (number: string) => {
    if (pin.length < 6) {
      setPin(pin + number);
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  useEffect(() => {
    if (pin.length === 6) {
      if (text.trim() === '') {
        alert('Please enter your Employee ID first');
        setPin('');
      } else {
        
        login(text, pin); 
        navigation.navigate('Home' as never); 
      }
    }
  }, [pin]);

  return (
    <View className="flex-1 items-center  px-5"
    style={{ backgroundColor: colors.background }}>
      <Text className={`text-2xl font-bold mt-20 mb-10 ${colors.text}`}>
        Employee ID:
      </Text>

      <TextInput
        className={`w-4/5 text-center border p-3 rounded-xl ${colors.border} ${colors.text}`}
        placeholder="Type your employee ID here"
        placeholderTextColor={colors.placeholder}
        keyboardType="numeric"
        value={text}
        onChangeText={(val) => setText(val.replace(/[^0-9]/g, ""))}
      />

      <View className="flex-row mt-10 mb-5">
        {Array(6)
          .fill(0)
          .map((_, i) => (
            <View
              key={i}
              className={`w-4 h-4 rounded-full m-1 mt-10 ${
                i < pin.length ? 'bg-blue-600' : 'bg-gray-400'
              }`}
            />
          ))}
      </View>

      <View className={`flex-row flex-wrap justify-center w-full mt-10`}>
        {['1','2','3','4','5','6','7','8','9','','0','⌫'].map((item, index) => (
          <TouchableOpacity
            activeOpacity={1}
            key={index}
            className={`${colors.text} w-[30%] aspect-square justify-center items-center m-[1.6%] mt-5 rounded-full ${colors.button} ${colors.border}${item === '' ? ' opacity-0' : ''}`}
            onPress={() => {
              if (item === '⌫') handleDelete();
              else if (item !== '') handleNumberPress(item);
            }}
          >
            <Text className="text-2xl font-bold">{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text className={`absolute bottom-5 text-center ${colors.text} font-bold`}>
        Powered by Right Apps Incorporated
      </Text>
    </View>
  );
}
