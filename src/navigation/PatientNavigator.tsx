import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import {
  Home,
  ClipboardList,
  Upload,
  Bell,
  User,
  LogOut,
  ChevronRight,
  HelpCircle,
  Store,
  MapPin,
  CircleUser,
} from 'lucide-react-native';


import HomeScreen from '../screens/Patient/HomeScreen';
import UploadPrescriptionScreen from '../screens/Patient/UploadPrescriptionScreen';
import NearbyPharmaciesScreen from '../screens/Patient/NearbyPharmaciesScreen';
import OrderDetailsScreen from '../screens/Patient/OrderDetailsScreen';
import TrackOrderScreen from '../screens/Patient/TrackOrderScreen';
import MyOrdersScreen from '../screens/Patient/MyOrdersScreen';
import NotificationsScreen from '../screens/Patient/NotificationsScreen';
import ProfileScreen from '../screens/Patient/ProfileScreen';
import SupportScreen from '../screens/Patient/SupportScreen';


const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props: any) => {
  const currentRoute = props.state.routeNames[props.state.index];

  const mainMenuItems = [
    { name: 'Home', icon: Home, route: 'HomeScreen' },
    { name: 'My Orders', icon: ClipboardList, route: 'MyOrders' },
    { name: 'Upload Prescription', icon: Upload, route: 'UploadPrescription' },
    { name: 'Nearby Pharmacies', icon: Store, route: 'NearbyPharmacies' },
    { name: 'Track Order', icon: MapPin, route: 'TrackOrder' },
  ];


  const preferencesItems = [
    { name: 'Notifications', icon: Bell, route: 'Notifications' },
    { name: 'Profile', icon: User, route: 'Profile' },
    { name: 'Support', icon: HelpCircle, route: 'Support' },
  ];

  const renderMenuItem = (item: any, index: number) => {
    const isActive = currentRoute === item.route;
    return (
      <TouchableOpacity
        key={index}
        style={[styles.menuItem, isActive && styles.menuItemActive]}
        onPress={() =>
          item.route === 'HomeScreen' ||
          item.route === 'UploadPrescription' ||
          item.route === 'NearbyPharmacies' ||
          item.route === 'TrackOrder' ||
          item.route === 'MyOrders' ||
          item.route === 'Notifications' ||
          item.route === 'Profile' ||
          item.route === 'Support'
            ? props.navigation.navigate(item.route)
            : null
        }
        activeOpacity={0.7}
      >
        <item.icon
          size={22}
          color={isActive ? '#2A7FFF' : '#64748B'}
          strokeWidth={isActive ? 2.5 : 2}
        />
        <Text style={[styles.menuText, isActive && styles.menuTextActive]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.drawerContainer}>
      {/* Modern Drawer Header - Moved outside ScrollView for 100% width constraint free */}
      <View style={styles.headerBackground}>
        {/* Profile Card */}
        <TouchableOpacity style={styles.profileCard} activeOpacity={0.8} onPress={() => props.navigation.navigate('Profile')}>
          <CircleUser size={50} color="#2A7FFF" strokeWidth={1.5} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Faisal Ahmad</Text>
            <Text style={styles.profileRole}>Premium Patient</Text>
          </View>
          <ChevronRight size={20} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{ paddingTop: 4 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Menu Sections */}
        <View style={styles.menuWrapper}>
          <Text style={styles.sectionLabel}>MAIN MENU</Text>
          <View style={styles.menuSection}>
            {mainMenuItems.map((item, index) => renderMenuItem(item, index))}
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionLabel}>PREFERENCES</Text>
          <View style={styles.menuSection}>
            {preferencesItems.map((item, index) => renderMenuItem(item, index))}
          </View>
        </View>
      </DrawerContentScrollView>

      {/* Logout Footer - Elevated */}
      <View style={styles.logoutWrapper}>
        <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8}>
          <LogOut size={20} color="#EF4444" strokeWidth={2.5} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const PatientNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { width: '82%', backgroundColor: '#FFFFFF' },
        drawerType: 'front',
        overlayColor: 'rgba(15, 23, 42, 0.4)', // Darker, premium overlay
      }}
    >
      <Drawer.Screen name="HomeScreen" component={HomeScreen} />
      <Drawer.Screen
        name="UploadPrescription"
        component={UploadPrescriptionScreen}
      />
      <Drawer.Screen
        name="NearbyPharmacies"
        component={NearbyPharmaciesScreen}
      />
      <Drawer.Screen name="OrderDetails" component={OrderDetailsScreen} />
      <Drawer.Screen name="TrackOrder" component={TrackOrderScreen} />
      <Drawer.Screen name="MyOrders" component={MyOrdersScreen} />
      <Drawer.Screen name="Notifications" component={NotificationsScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Support" component={SupportScreen} />
    </Drawer.Navigator>

  );
};

export default PatientNavigator;

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerBackground: {
    backgroundColor: '#F8FAFC',
    paddingTop: 56,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  profileImg: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E2E8F0',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 12,
  },
  profileName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  profileRole: {
    fontSize: 13,
    color: '#00A896', // Secondary teal color
    fontWeight: '500',
  },
  menuWrapper: {
    paddingHorizontal: 10,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#94A3B8',
    letterSpacing: 1.2,
    marginTop: 8,
    marginBottom: 4,
    paddingHorizontal: 6,
  },
  menuSection: {
    marginBottom: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 2,
  },
  menuItemActive: {
    backgroundColor: '#F0F7FF',
  },
  menuText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4B5563',
    marginLeft: 14,
  },
  menuTextActive: {
    color: '#2A7FFF',
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 6,
    marginHorizontal: 12,
  },
  logoutWrapper: {
    padding: 16,
    paddingBottom: 30, // Extra padding for rounded screens
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F8FAFC',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: 12,
    borderRadius: 12,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#EF4444',
    marginLeft: 10,
  },
});
