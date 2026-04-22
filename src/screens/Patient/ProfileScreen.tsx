import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  User,
  Phone,
  MapPin,
  Lock,
  Bell,
  Globe,
  Moon,
  LogOut,
  Edit3,
  ChevronRight,
  Mail,
  Calendar,
  CircleUser,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';

const { width } = Dimensions.get('window');

const ProfileScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [isDarkMode, setIsDarkMode] = useState(false);

  const personalInfo = [
    { icon: User, label: 'Full Name', value: 'Faisal Ahmad' },
    { icon: Phone, label: 'Phone Number', value: '+92 300 1234567' },
    { icon: Mail, label: 'Email', value: 'faisal.ahmad@example.com' },
    { icon: MapPin, label: 'Address', value: 'House #42, Street 7, Sector F-10/4, Islamabad' },
    { icon: Calendar, label: 'Date of Birth', value: '12 Jan 1992' },
  ];

  const profileSettings = [
    { icon: Lock, title: 'Change Password', color: '#64748B' },
    { icon: Bell, title: 'Notification Settings', color: '#64748B' },
    { icon: MapPin, title: 'Saved Addresses', color: '#64748B' },
  ];

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout from Smart Digital Pharmacy?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => navigation.navigate('HomeScreen') 
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.openDrawer()}
        >
          <Menu size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatarIconBox}>
              <CircleUser size={100} color={Colors.primary} strokeWidth={1} />
            </View>
            <TouchableOpacity style={styles.editAvatarButton}>
              <Edit3 size={16} color="#FFFFFF" strokeWidth={2.5} />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Faisal Ahmad</Text>
          <Text style={styles.userRole}>Premium Healthcare Member</Text>
          
          <TouchableOpacity style={styles.editProfileButton}>
            <Text style={styles.editProfileButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Personal Info Card */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PERSONAL INFORMATION</Text>
          <View style={styles.card}>
            {personalInfo.map((item, index) => (
              <View key={index}>
                <View style={styles.infoRow}>
                  <View style={styles.iconBox}>
                    <item.icon size={20} color={Colors.primary} />
                  </View>
                  <View style={styles.infoContent}>
                    <Text style={styles.infoLabel}>{item.label}</Text>
                    <Text style={styles.infoValue}>{item.value}</Text>
                  </View>
                  <TouchableOpacity>
                    <Edit3 size={18} color="#CBD5E1" />
                  </TouchableOpacity>
                </View>
                {index < personalInfo.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ACCOUNT SETTINGS</Text>
          <View style={styles.card}>
            {profileSettings.map((item, index) => (
              <TouchableOpacity key={index} style={styles.settingRow}>
                <View style={[styles.iconBox, { backgroundColor: '#F8FAFC' }]}>
                  <item.icon size={20} color={item.color} />
                </View>
                <Text style={styles.settingTitle}>{item.title}</Text>
                <ChevronRight size={20} color="#CBD5E1" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* App Preferences */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>APP PREFERENCES</Text>
          <View style={styles.card}>
            <View style={styles.settingRow}>
              <View style={[styles.iconBox, { backgroundColor: '#F8FAFC' }]}>
                <Moon size={20} color="#64748B" />
              </View>
              <Text style={styles.settingTitle}>Dark Mode</Text>
              <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
                trackColor={{ false: '#E2E8F0', true: Colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.settingRow}>
              <View style={[styles.iconBox, { backgroundColor: '#F8FAFC' }]}>
                <Globe size={20} color="#64748B" />
              </View>
              <Text style={styles.settingTitle}>Language</Text>
              <Text style={styles.languageText}>English</Text>
              <ChevronRight size={20} color="#CBD5E1" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color="#EF4444" strokeWidth={2.5} />
          <Text style={styles.logoutButtonText}>Disconnect & Logout</Text>
        </TouchableOpacity>

        <View style={styles.footerInfo}>
          <Text style={styles.versionText}>Smart Digital Pharmacy v1.0.4</Text>
          <Text style={styles.footerSecondary}>Developed with care for your health</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  headerButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  heroSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatarIconBox: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: '#E0F2FE',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#F0F7FF',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.primary,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 20,
  },
  editProfileButton: {
    backgroundColor: '#F0F7FF',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0F2FE',
  },
  editProfileButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
  },
  section: {
    marginTop: 28,
    paddingHorizontal: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1.2,
    marginBottom: 12,
    marginLeft: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoContent: {
    flex: 1,
    marginLeft: 14,
  },
  infoLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginLeft: 54,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginLeft: 14,
  },
  languageText: {
    fontSize: 14,
    color: '#64748B',
    marginRight: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    marginHorizontal: 16,
    marginTop: 40,
    paddingVertical: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#EF4444',
    marginLeft: 10,
  },
  footerInfo: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 20,
  },
  versionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#94A3B8',
  },
  footerSecondary: {
    fontSize: 12,
    color: '#CBD5E1',
    marginTop: 4,
  },
});
