import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

import CameraScreen from '../src/tabs/Camera';
import Login from '../src/tabs/Login';
import Home from '../src/tabs/Home';
import Loans from '../src/sub_tabs/Loans';
import PassSlip from '../src/sub_tabs/PassSlip';
import Leave from '../src/sub_tabs/Leave';
import OfficeOrder from '../src/sub_tabs/OfficeOrder';
import Message from '../src/sub_tabs/Message';
import OverTime from '../src/sub_tabs/OverTime';
import DTR from '../src/sub_tabs/DTR';
import Payslip from '../src/sub_tabs/Payslip';
import CompensatoryTimeOff from '../src/sub_tabs/CompensatoryTimeOff';
import Profile from '~/sub_tabs/Profile';
import UploadDocuments from '../src/sub_tabs/UploadDocuments';
import Notications from '~/sub_tabs/Notications';
import UpdateProfile from '~/sub_tabs/UpdateProfile';

const Stack = createNativeStackNavigator();

export type RootStackParamList = {
  Login: { pinCode?: string };
  Home: undefined;
  Camera: undefined;
  DTR: { action?: 'in' | 'out'; time?: string; photo?: string };
  Payslip: undefined;
  Loans: undefined;
  PassSlip: undefined;
  OverTime: undefined;
  Leave: undefined;
  'Office Order': undefined;
  Message: undefined;
  CompensatoryTimeOff: undefined;
  Profile: undefined;
  UploadDocuments: undefined;
  Notifications: undefined;
  UpdateProfile: undefined;
};

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Camera" component={CameraScreen} />
        <Stack.Screen name="DTR" component={DTR} />
        <Stack.Screen name="Payslip" component={Payslip} />
        <Stack.Screen name="Loans" component={Loans} />
        <Stack.Screen name="PassSlip" component={PassSlip} />
        <Stack.Screen name="OverTime" component={OverTime} />
        <Stack.Screen name="Leave" component={Leave} />
        <Stack.Screen name="Office Order" component={OfficeOrder} />
        <Stack.Screen name="Message" component={Message} />
        <Stack.Screen name="CompensatoryTimeOff" component={CompensatoryTimeOff} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="UploadDocuments" component={UploadDocuments} />
        <Stack.Screen name="Notifications" component={Notications} />
        <Stack.Screen name="UpdateProfile" component={UpdateProfile} />
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}
