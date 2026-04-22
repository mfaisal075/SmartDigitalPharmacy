import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import {
  LayoutDashboard,
  ClipboardList,
  User,
  HelpCircle,
  LogOut,
  ChevronRight,
  CircleUser,
  Settings,
  Bell,
  Package,
  ClipboardCheck,
} from 'lucide-react-native';

import PharmacyDashboardScreen from '../screens/Pharmacy/PharmacyDashboardScreen';
import PharmacyOrdersScreen from '../screens/Pharmacy/PharmacyOrdersScreen';
import PharmacyOrderDetailScreen from '../screens/Pharmacy/PharmacyOrderDetailScreen';
import PharmacyProfileScreen from '../screens/Pharmacy/PharmacyProfileScreen';
import PharmacySupportScreen from '../screens/Pharmacy/PharmacySupportScreen';
import PharmacyReportsScreen from '../screens/Pharmacy/PharmacyReportsScreen';
import PharmacyInventoryScreen from '../screens/Pharmacy/PharmacyInventoryScreen';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props: any) => {
  const currentRoute = props.state.routeNames[props.state.index];

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, route: 'PharmacyDashboard' },
    { name: 'Orders', icon: ClipboardList, route: 'PharmacyOrders' },
    { name: 'Inventory', icon: Package, route: 'PharmacyInventory' },
    { name: 'Reports', icon: ClipboardCheck, route: 'PharmacyReports' },
    { name: 'Profile', icon: User, route: 'PharmacyProfile' },
    { name: 'Support', icon: HelpCircle, route: 'PharmacySupport' },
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
      <View style={styles.headerBackground}>
        <TouchableOpacity style={styles.profileCard} activeOpacity={0.8}>
          <View style={styles.avatarIconBox}>
            <CircleUser size={50} color="#2A7FFF" strokeWidth={1.5} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Al-Shifa Pharmacy</Text>
            <Text style={styles.profileRole}>Pharmacy Owner</Text>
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
          <LogOut size={20} color="#EF4444" strokeWidth={2.5} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const PharmacyNavigator = () => {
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
      <Drawer.Screen name="PharmacyDashboard" component={PharmacyDashboardScreen} />
      <Drawer.Screen name="PharmacyOrders" component={PharmacyOrdersScreen} />
      <Drawer.Screen name="PharmacyOrderDetail" component={PharmacyOrderDetailScreen} />
      <Drawer.Screen name="PharmacyInventory" component={PharmacyInventoryScreen} />
      <Drawer.Screen name="PharmacyReports" component={PharmacyReportsScreen} />
      <Drawer.Screen name="PharmacyProfile" component={PharmacyProfileScreen} />
      <Drawer.Screen name="PharmacySupport" component={PharmacySupportScreen} />
    </Drawer.Navigator>
  );
};

export default PharmacyNavigator;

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
    color: '#00A896',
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
    color: '#2A7FFF',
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
    color: '#EF4444',
    marginLeft: 10,
  },
});
