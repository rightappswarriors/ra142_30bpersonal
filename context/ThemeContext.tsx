import { createContext, useContext, useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

export type Theme = 'light' | 'dark'

interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
  colors: {
    background: string
    surface: string
    primary: string
    text: string
    textSecondary: string
    border: string
    card: string
    success: string
    warning: string
    error: string
    icon: string
    backgroundHex: string
    placeholder: string
    cardBackground: string
    modalBackground: string
    overlay: string
    button: string
    iconBackground: string
    cameraButtonBg: string
    textinput: string
    iconMuted: string

    cto:{
    Active: string
    Available: string
    Completed: string
    }
  }
}


type Colors = ThemeContextType['colors']

const lightColors: Colors = {
  background: "#f3f4f6",
  backgroundHex: "#F9F9F9",
  surface: "bg-gray-200",
  primary: "text-blue-500",
  text: "text-gray-900",
  textSecondary: "text-gray-600",
  border: "#6B7280",
  card: "bg-gray-200",
  success: "text-green-500",
  warning: "text-yellow-500",
  error: "text-red-500",
  icon: '#1F2937',
  placeholder: '#9CA3AF',
  cardBackground: "bg-blue-300",
  modalBackground: "#f3f4f6", 
  overlay: "rgba(0, 0, 0, 0.3)",
  button: "bg-orange-500",
  iconBackground: "bg-gray-200",
  cameraButtonBg: "bg-blue-600",
  textinput: "#111827",
  iconMuted: "#9CA3AF",
  cto: {
    Active: '#FFA500',
    Available: '#4CAF50',
    Completed: '#808080',
  }
}

const darkColors: Colors = {
  background: "#222222",
  backgroundHex: "#222222",
  surface: "bg-gray-800",
  primary: "text-blue-400",
  text: "text-white",
  textSecondary: "text-gray-300", 
  border: "#FFFFFFB3", 
  card: "bg-gray-800",
  success: "text-green-400",
  warning: "text-yellow-400",
  error: "text-red-400",
  icon: '#D1D5DB',
  placeholder: '#6B7280',
  cardBackground: "bg-blue-600",
  modalBackground: "bg-orange-600",
  overlay: "rgba(0, 0, 0, 0.5)",
  button: "bg-orange-600",
  iconBackground: "bg-gray-800",
  cameraButtonBg: "bg-blue-300",
  textinput: "#f9fafb",
  iconMuted: "#64748B",
  cto: {
    Active: '#FFB347',
    Available: '#7CFC00',
    Completed: '#A9A9A9',
  }
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

const THEME_STORAGE_KEY = 'app_theme'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    loadTheme()
  }, [])

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY)
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme)
      }
    } catch (error) {
      console.error('Error loading theme:', error)
    }
  }

  const toggleTheme = async () => {
    try {
      const newTheme: Theme = theme === 'light' ? 'dark' : 'light'
      setTheme(newTheme)
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newTheme)
    } catch (error) {
      console.error('Error saving theme:', error)
    }
  }

  const colors = theme === 'light' ? lightColors : darkColors

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        colors,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
