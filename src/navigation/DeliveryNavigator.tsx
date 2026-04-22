import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import {
  ClipboardList,
  History,
  User,
  HelpCircle,
  LogOut,
  ChevronRight,
  CircleUser,
  Map,
} from 'lucide-react-native';

import AssignedOrdersScreen from '../screens/Delivery/AssignedOrdersScreen';
import DeliveryTrackingScreen from '../screens/Delivery/DeliveryTrackingScreen';
import DeliveryHistoryScreen from '../screens/Delivery/DeliveryHistoryScreen';
import DeliveryProfileScreen from '../screens/Delivery/DeliveryProfileScreen';
import SupportScreen from '../screens/Delivery/SupportScreen';
import { Colors } from '../theme/Colors';

const Drawer = createDrawerNavigator();


const CustomDrawerContent = (props: any) => {
  const currentRoute = props.state.routeNames[props.state.index];

  const menuItems = [
    { name: 'Assigned Orders', icon: ClipboardList, route: 'AssignedOrders' },
    { name: 'Delivery Tracking', icon: Map, route: 'DeliveryTracking' },
    { name: 'Delivery History', icon: History, route: 'DeliveryHistory' },
    { name: 'Profile', icon: User, route: 'Profile' },
    { name: 'Support', icon: HelpCircle, route: 'Support' },
  ];

  const renderMenuItem = (item: any, index: number) => {
    const isActive = currentRoute === item.route;
    return (
      <TouchableOpacity
        key={index}
        style={[styles.menuItem, isActive && styles.menuItemActive]}
        onPress={() => props.navigation.navigate(item.route)}
        activeOpacity={0.7}
      >
        <item.icon
          size={22}
          color={isActive ? Colors.primary : '#64748B'}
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
      <View style={styles.headerBackground}>
        <TouchableOpacity style={styles.profileCard} activeOpacity={0.8}>
          <View style={styles.avatarIconBox}>
            <CircleUser size={50} color={Colors.primary} strokeWidth={1.5} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>John Doe</Text>
            <Text style={styles.profileRole}>Delivery Rider</Text>
          </View>
          <ChevronRight size={20} color="#94A3B8" />
        </TouchableOpacity>
      </View>

      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{ paddingTop: 4 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.menuWrapper}>
          <Text style={styles.sectionLabel}>MAIN MENU</Text>
          <View style={styles.menuSection}>
            {menuItems.map((item, index) => renderMenuItem(item, index))}
          </View>
        </View>
      </DrawerContentScrollView>

      <View style={styles.logoutWrapper}>
        <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8}>
          <LogOut size={20} color={Colors.error} strokeWidth={2.5} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const DeliveryNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { width: '82%', backgroundColor: '#FFFFFF' },
        drawerType: 'front',
        overlayColor: 'rgba(15, 23, 42, 0.4)',
      }}
    >
      <Drawer.Screen name="AssignedOrders" component={AssignedOrdersScreen} />
      <Drawer.Screen name="DeliveryTracking" component={DeliveryTrackingScreen} />
      <Drawer.Screen name="DeliveryHistory" component={DeliveryHistoryScreen} />
      <Drawer.Screen name="Profile" component={DeliveryProfileScreen} />
      <Drawer.Screen name="Support" component={SupportScreen} />
    </Drawer.Navigator>
  );
};

export default DeliveryNavigator;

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
  avatarIconBox: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0F2FE',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 12,
  },
  profileName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  profileRole: {
    fontSize: 12,
    color: Colors.secondary,
    fontWeight: '600',
  },
  menuWrapper: {
    paddingHorizontal: 10,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1.2,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 6,
  },
  menuSection: {
    marginBottom: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 4,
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
    color: Colors.primary,
    fontWeight: '700',
  },
  logoutWrapper: {
    padding: 16,
    paddingBottom: 30,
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
    color: Colors.error,
    marginLeft: 10,
  },
});
