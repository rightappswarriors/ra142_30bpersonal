import { View, Text, TouchableOpacity, FlatList, Alert } from 'react-native'
import { useState } from 'react'
import { MaterialIcons } from '@expo/vector-icons'
import DateTimePickerModal from 'react-native-modal-datetime-picker'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from 'context/ThemeContext'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RootStackParamList } from 'routes/navigation'

type CompensatoryTimeOffNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'CompensatoryTimeOff'
>

interface CTOItem {
  id: string
  earnedDate: string | null
  plannedDate: string | null
  hours: number
  status: 'Active' | 'Available' | 'Completed'
}

const initialCTO: CTOItem[] = [
  { id: '1', earnedDate: null, plannedDate: null, hours: 8, status: 'Active' },
  { id: '2', earnedDate: null, plannedDate: null, hours: 4, status: 'Available' },
]

export default function CompensatoryTimeOff() {
  const [ctoList, setCtoList] = useState<CTOItem[]>(initialCTO)
  const [showPicker, setShowPicker] = useState(false)
  const [currentItemId, setCurrentItemId] = useState<string | null>(null)
  const [pickingField, setPickingField] = useState<'earned' | null>(null)

  const { colors } = useTheme()
  const navigation = useNavigation<CompensatoryTimeOffNavigationProp>()

  const handleConfirm = (date: Date) => {
    if (currentItemId && pickingField) {
      const formattedDate = `${date.getFullYear()}-${(date.getMonth() + 1)
        .toString()
        .padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`

      setCtoList(prev =>
        prev.map(item =>
          item.id === currentItemId ? { ...item, earnedDate: formattedDate } : item
        )
      )
    }
    setShowPicker(false)
    setCurrentItemId(null)
    setPickingField(null)
  }

  const confirmClaim = (item: CTOItem) => {
    Alert.alert(
      'Claim CTO',
      'Are you sure you want to claim this CTO?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => {
            setCtoList(prev =>
              prev.map(cto =>
                cto.id === item.id ? { ...cto, status: 'Active' } : cto
              )
            )
          }
        }
      ]
    )
  }

  const confirmComplete = (item: CTOItem) => {
    Alert.alert(
      'Complete CTO',
      'Mark this CTO as completed?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes',
          onPress: () => {
            setCtoList(prev =>
              prev.map(cto =>
                cto.id === item.id ? { ...cto, status: 'Completed' } : cto
              )
            )
          }
        }
      ]
    )
  }

  const handleItemPress = (item: CTOItem) => {
    if (item.status === 'Available') confirmClaim(item)
    if (item.status === 'Active') confirmComplete(item)
    if (item.status === 'Completed') return
  }

  const renderItem = ({ item }: { item: CTOItem }) => {
    const isClickable = item.status !== 'Completed'

    return (
      <TouchableOpacity
        activeOpacity={isClickable ? 0.7 : 1}
        disabled={!isClickable}
        onPress={() => handleItemPress(item)}
        className={`${colors.card} ${colors.border} p-4 rounded-xl mb-3 shadow`}
      >
        <Text className={`${colors.text} font-bold text-lg`}>
          Earned: {item.earnedDate ?? 'Select Earned Date'}
        </Text>

        <View className="mt-1 flex-row items-center">
          <MaterialIcons
            name="check-circle"
            size={24}
            color={colors.cto[item.status]}
          />
          <Text className={`ml-2 ${colors.text}`}>
            {item.status === 'Available'
              ? 'Tap to Claim'
              : item.status === 'Active'
              ? 'Tap to Complete'
              : 'Completed'}
          </Text>
        </View>

        <TouchableOpacity
          className="mt-2 flex-row items-center"
          onPress={() => {
            setCurrentItemId(item.id)
            setPickingField('earned')
            setShowPicker(true)
          }}
        >
          <MaterialIcons
            name="calendar-month"
            size={24}
            color={colors.cto[item.status]}
          />
          <Text className={`ml-2 ${colors.text}`}>Select Earned Date</Text>
        </TouchableOpacity>

        <Text className={`${colors.text} mt-2 font-semibold`}>
          Hours: {item.hours}
        </Text>

        <View
          className="mt-1 px-2 py-1 rounded-full self-start"
          style={{ backgroundColor: colors.cto[item.status] }}
        >
          <Text className={`${colors.text} font-semibold`}>{item.status}</Text>
        </View>
      </TouchableOpacity>
    )
  }

  return (
    <View
      className="flex-1 p-5 pt-12"
      style={{ backgroundColor: colors.background }}
    >
      <View className="flex-row items-center justify-between mb-4 mt-5">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={30} color={colors.icon} />
        </TouchableOpacity>
        <Text className={`text-xl font-bold ${colors.text}`}>CTO</Text>
        <View className="w-[30px]" />
      </View>

      <FlatList
        data={ctoList}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        className="mt-10"
      />

      <DateTimePickerModal
        isVisible={showPicker}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={() => setShowPicker(false)}
      />
    </View>
  )
}
