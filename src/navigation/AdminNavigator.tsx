import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import {
  LayoutDashboard,
  Users,
  Store,
  ShoppingBag,
  BarChart3,
  Settings,
  LogOut,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react-native';

import AdminDashboardScreen from '../screens/Admin/AdminDashboardScreen';
import AdminUsersScreen from '../screens/Admin/AdminUsersScreen';
import AdminPharmaciesScreen from '../screens/Admin/AdminPharmaciesScreen';
import AdminOrdersScreen from '../screens/Admin/AdminOrdersScreen';
import AdminReportsScreen from '../screens/Admin/AdminReportsScreen';
import AdminSettingsScreen from '../screens/Admin/AdminSettingsScreen';
import { Colors } from '../theme/Colors';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props: any) => {
  const currentRoute = props.state.routeNames[props.state.index];

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, route: 'AdminDashboard' },
    { name: 'Users', icon: Users, route: 'AdminUsers' },
    { name: 'Pharmacies', icon: Store, route: 'AdminPharmacies' },
    { name: 'Orders', icon: ShoppingBag, route: 'AdminOrders' },
    { name: 'Reports', icon: BarChart3, route: 'AdminReports' },
    { name: 'Settings', icon: Settings, route: 'AdminSettings' },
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
        <View style={styles.profileCard}>
          <View style={styles.avatarIconBox}>
            <ShieldCheck size={50} color={Colors.primary} strokeWidth={1.5} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Admin Control</Text>
            <Text style={styles.profileRole}>System Administrator</Text>
          </View>
        </View>
      </View>

      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{ paddingTop: 4 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.menuWrapper}>
          <Text style={styles.sectionLabel}>ADMIN PORTAL</Text>
          <View style={styles.menuSection}>
            {menuItems.map((item, index) => renderMenuItem(item, index))}
          </View>
        </View>
      </DrawerContentScrollView>

      <View style={styles.logoutWrapper}>
        <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8} onPress={() => props.navigation.navigate('AuthNavigator')}>
          <LogOut size={20} color={Colors.error} strokeWidth={2.5} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const AdminNavigator = () => {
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
      <Drawer.Screen name="AdminDashboard" component={AdminDashboardScreen} />
      {/* 
          Mock placeholder screens for other menu items to avoid crashes if navigation happens.
          In a real app, these would be separate files.
      */}
      <Drawer.Screen name="AdminUsers" component={AdminUsersScreen} />
      <Drawer.Screen name="AdminPharmacies" component={AdminPharmaciesScreen} />
      <Drawer.Screen name="AdminOrders" component={AdminOrdersScreen} />
      <Drawer.Screen name="AdminReports" component={AdminReportsScreen} />
      <Drawer.Screen name="AdminSettings" component={AdminSettingsScreen} />
    </Drawer.Navigator>
  );
};

export default AdminNavigator;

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
    color: Colors.primary,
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
