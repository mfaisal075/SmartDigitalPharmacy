import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  Edit2,
  Lock,
  Bell,
  Users,
  LogOut,
  CheckCircle,
  MapPin,
  Clock,
  Phone,
  ShieldCheck,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';

const PharmacyProfileScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  const renderDetailRow = (icon: any, label: string, value: string) => (
    <View style={styles.detailRow}>
      <View style={styles.detailIconBox}>
        {React.createElement(icon, { size: 18, color: '#64748B' })}
      </View>
      <View style={styles.detailContent}>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
      <TouchableOpacity style={styles.editIconButton}>
        <Edit2 size={16} color="#2A7FFF" />
      </TouchableOpacity>
    </View>
  );

  const renderSettingItem = (icon: any, title: string, subtitle: string, rightElement?: any) => (
    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
      <View style={styles.settingIconBox}>
        {React.createElement(icon, { size: 20, color: '#1E293B' })}
      </View>
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingSubtitle}>{subtitle}</Text>
      </View>
      {rightElement || <Edit2 size={16} color="#94A3B8" />}
    </TouchableOpacity>
  );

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
        <Text style={styles.headerTitle}>Pharmacy Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Profile Overview Card */}
        <View style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <View style={styles.logoContainer}>
              <View style={styles.logoCircle}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?w=200&q=80' }} 
                  style={styles.logoImage} 
                />
              </View>
              <View style={styles.verifiedBadge}>
                <CheckCircle size={14} color="#FFFFFF" />
              </View>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.pharmacyName}>Al-Shifa Pharmacy</Text>
              <Text style={styles.pharmacyEmail}>contact@alshifa.com</Text>
              <View style={styles.statusBadge}>
                <ShieldCheck size={12} color="#00A896" style={{ marginRight: 4 }} />
                <Text style={styles.statusText}>Verified Partner</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Pharmacy Details Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Pharmacy Information</Text>
        </View>
        <View style={styles.detailsCard}>
          {renderDetailRow(ShieldCheck, "License Number", "PHA-2023-88901")}
          <View style={styles.cardDivider} />
          {renderDetailRow(MapPin, "Address", "House #42, Block C, Gulberg III, Lahore")}
          <View style={styles.cardDivider} />
          {renderDetailRow(Clock, "Operating Hours", "08:00 AM - 11:30 PM")}
          <View style={styles.cardDivider} />
          {renderDetailRow(Phone, "Primary Contact", "+92 312 4567890")}
        </View>

        {/* Account Settings Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
        </View>
        <View style={styles.settingsCard}>
          {renderSettingItem(Lock, "Change Password", "Security & Authentication")}
          <View style={styles.cardDivider} />
          {renderSettingItem(Bell, "Notifications", "Alerts & Preferences", 
            <Switch 
              value={true} 
              trackColor={{ false: '#E2E8F0', true: '#2A7FFF' }}
              thumbColor="#FFFFFF"
              ios_backgroundColor="#E2E8F0"
            />
          )}
          <View style={styles.cardDivider} />
          {renderSettingItem(Users, "Manage Staff", "Add/Remove pharmacy staff members")}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton}>
          <LogOut size={20} color="#EF4444" style={{ marginRight: 10 }} />
          <Text style={styles.logoutText}>Logout from Device</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default PharmacyProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  headerButton: {
    padding: 8,
    marginLeft: -8,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    position: 'relative',
  },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#F8FAFC',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#00A896',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  profileInfo: {
    marginLeft: 20,
    flex: 1,
  },
  pharmacyName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  pharmacyEmail: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#F0FDFA',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#00A896',
  },
  sectionHeader: {
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  detailIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailContent: {
    marginLeft: 16,
    flex: 1,
  },
  detailLabel: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '700',
  },
  editIconButton: {
    padding: 8,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginLeft: 56,
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 8,
    marginBottom: 24,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  settingIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingText: {
    marginLeft: 16,
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#FEE2E2',
    marginTop: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#EF4444',
  },
});
