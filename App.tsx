import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Navigation from './routes/navigation';
import './global.css';
import { ThemeProvider } from 'context/ThemeContext';
import { AuthProvider } from 'context/AuthContext'; 
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <SafeAreaProvider>  
          <AuthProvider>
            <Navigation />
          </AuthProvider>
        </SafeAreaProvider>
      </ThemeProvider>
      <Toast />
    </GestureHandlerRootView>
  );
}
