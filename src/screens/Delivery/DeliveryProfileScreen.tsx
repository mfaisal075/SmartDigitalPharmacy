import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import {
  CircleUser,
  Settings,
  Package,
  Wallet,
  Star,
  User,
  Phone,
  Shield,
  Bike,
  Lock,
  Bell,
  LogOut,
  ChevronRight,
} from 'lucide-react-native';
import { Colors } from '../../theme/Colors';
import AppHeader from '../../components/AppHeader';

const DeliveryProfileScreen = ({ navigation }: any) => {
  const riderData = {
    name: 'John Doe',
    phone: '+92 300 1234567',
    cnic: '42101-1234567-1',
    vehicle: 'Honda CD 70 (KCC-123)',
    status: 'Active',
    totalDeliveries: '1,240',
    totalEarnings: 'PKR 45,200',
    rating: '4.8',
  };


  const renderProfileOverview = () => (
    <View style={styles.profileOverview}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatarBox}>
          <CircleUser size={80} color={Colors.primary} strokeWidth={1} />
        </View>
        <View style={styles.statusBadge}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>{riderData.status}</Text>
        </View>
      </View>
      <Text style={styles.riderName}>{riderData.name}</Text>
      <Text style={styles.riderPhone}>{riderData.phone}</Text>
    </View>
  );

  const InfoRow = ({ label, value, icon: Icon }: any) => (
    <View style={styles.infoRow}>
      <View style={styles.infoLabelContainer}>
        <Icon size={18} color={Colors.textSecondary} />
        <Text style={styles.infoLabel}>{label}</Text>
      </View>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );

  const StatItem = ({ label, value, icon: Icon, color }: any) => (
    <View style={styles.statItem}>
      <View style={[styles.statIconBox, { backgroundColor: color + '15' }]}>
        <Icon size={20} color={color} />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  const SettingItem = ({ label, icon: Icon }: any) => (
    <TouchableOpacity style={styles.settingItem} activeOpacity={0.7}>
      <View style={styles.settingLeft}>
        <View style={styles.settingIconBox}>
          <Icon size={20} color={Colors.textPrimary} />
        </View>
        <Text style={styles.settingLabel}>{label}</Text>
      </View>
      <ChevronRight size={18} color="#94A3B8" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <AppHeader
        title="Profile"
        showDrawer
        rightElement={
          <TouchableOpacity style={styles.bellButton}>
            <Settings size={22} color="#4B5563" />
          </TouchableOpacity>
        }
      />
      
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {renderProfileOverview()}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Work Summary</Text>
          <View style={styles.summaryCard}>
            <StatItem 
              label="Deliveries" 
              value={riderData.totalDeliveries} 
              icon={Package} 
              color={Colors.primary} 
            />
            <View style={styles.statDivider} />
            <StatItem 
              label="Earnings" 
              value={riderData.totalEarnings} 
              icon={Wallet} 
              color={Colors.secondary} 
            />
            <View style={styles.statDivider} />
            <StatItem 
              label="Rating" 
              value={riderData.rating} 
              icon={Star} 
              color="#F59E0B" 
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <View style={styles.infoCard}>
            <InfoRow label="Full Name" value={riderData.name} icon={User} />
            <View style={styles.rowDivider} />
            <InfoRow label="Phone Number" value={riderData.phone} icon={Phone} />
            <View style={styles.rowDivider} />
            <InfoRow label="CNIC / ID" value={riderData.cnic} icon={Shield} />
            <View style={styles.rowDivider} />
            <InfoRow label="Vehicle" value={riderData.vehicle} icon={Bike} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <View style={styles.settingsCard}>
            <SettingItem label="Change Password" icon={Lock} />
            <View style={styles.rowDivider} />
            <SettingItem label="Notification Settings" icon={Bell} />
          </View>
        </View>

        <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8}>
          <LogOut size={20} color={Colors.error} strokeWidth={2.5} />
          <Text style={styles.logoutText}>Logout from Account</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.versionText}>Version 1.0.42 (Production)</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DeliveryProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileOverview: {
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 10,
  },
  bellButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  avatarContainer: {
    marginBottom: 16,
    position: 'relative',
  },
  avatarBox: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 5,
  },
  statusBadge: {
    position: 'absolute',
    bottom: -4,
    backgroundColor: '#ECFDF5',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.secondary,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.secondary,
  },
  riderName: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  riderPhone: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 4,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    height: 60,
    backgroundColor: '#F1F5F9',
    alignSelf: 'center',
  },
  infoCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  infoLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  infoLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#F8FAFC',
  },
  settingsCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  settingIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: 32,
    backgroundColor: '#FEF2F2',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.error,
  },
  footer: {
    alignItems: 'center',
    marginTop: 30,
  },
  versionText: {
    fontSize: 12,
    color: '#CBD5E1',
    fontWeight: '600',
  },
});
