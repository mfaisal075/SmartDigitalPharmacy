import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import AuthNavigator from './AuthNavigator';
import PatientNavigator from './PatientNavigator';
import PharmacyNavigator from './PharmacyNavigator';
import DeliveryNavigator from './DeliveryNavigator';
import AdminNavigator from './AdminNavigator';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen component={SplashScreen} name="SplashScreen" />
      <Stack.Screen component={AuthNavigator} name="AuthNavigator" />
      <Stack.Screen component={PatientNavigator} name="PatientNavigator" />
      <Stack.Screen component={PharmacyNavigator} name="PharmacyNavigator" />
      <Stack.Screen component={DeliveryNavigator} name="DeliveryNavigator" />
      <Stack.Screen component={AdminNavigator} name="AdminNavigator" />
    </Stack.Navigator>
  );
};

export default AppNavigator;
