import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
  Platform,
} from 'react-native';
import {
  Bell,
  Lock,
  Globe,
  BellRing,
  ShieldCheck,
  Settings2,
  Database,
  ChevronRight,
  Mail,
  Phone,
  AppWindow,
  Percent,
  Truck,
  Layers,
  CloudDownload,
  FileDown,
} from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';
import { Colors } from '../../theme/Colors';

const SettingSection = ({ title, icon: Icon, children }: any) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <View style={[styles.sectionIcon, { backgroundColor: Colors.primary + '10' }]}>
        <Icon size={20} color={Colors.primary} />
      </View>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
    <View style={styles.sectionContent}>{children}</View>
  </View>
);

const InputItem = ({ label, value, onChangeText, placeholder, icon: Icon, keyboardType = 'default' }: any) => (
  <View style={styles.inputWrapper}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputContainer}>
      {Icon && <Icon size={18} color="#94A3B8" style={styles.inputIcon} />}
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94A3B8"
        keyboardType={keyboardType}
      />
    </View>
  </View>
);

const ToggleItem = ({ label, value, onValueChange, icon: Icon }: any) => (
  <View style={styles.toggleRow}>
    <View style={styles.toggleLeft}>
      {Icon && <Icon size={18} color="#64748B" style={styles.rowIcon} />}
      <Text style={styles.toggleLabel}>{label}</Text>
    </View>
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: '#E2E8F0', true: Colors.primary + '70' }}
      thumbColor={value ? Colors.primary : '#F1F5F9'}
      ios_backgroundColor="#E2E8F0"
    />
  </View>
);

const ActionItem = ({ label, icon: Icon, onPress, variant = 'default' }: any) => (
  <TouchableOpacity 
    style={[styles.actionRow, variant === 'danger' && styles.actionRowDanger]} 
    onPress={onPress}
  >
    <View style={styles.toggleLeft}>
      {Icon && <Icon size={18} color={variant === 'danger' ? Colors.error : '#64748B'} style={styles.rowIcon} />}
      <Text style={[styles.actionLabel, variant === 'danger' && styles.actionLabelDanger]}>{label}</Text>
    </View>
    <ChevronRight size={18} color={variant === 'danger' ? Colors.error : '#CBD5E1'} />
  </TouchableOpacity>
);

const AdminSettingsScreen = () => {
  const [appName, setAppName] = useState('Smart Digital Pharmacy');
  const [systemEmail, setSystemEmail] = useState('admin@pharmacy.com');
  const [contactNo, setContactNo] = useState('+92 300 1234567');
  
  const [orderAlerts, setOrderAlerts] = useState(true);
  const [userRegs, setUserRegs] = useState(true);
  const [sysUpdates, setSysUpdates] = useState(false);
  
  const [twoFactor, setTwoFactor] = useState(false);
  
  const [deliveryFee, setDeliveryFee] = useState('150');
  const [commission, setCommission] = useState('10');
  const [orderLimit, setOrderLimit] = useState('500');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <AppHeader title="Settings" showDrawer />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        <SettingSection title="General Settings" icon={Globe}>
          <InputItem 
            label="Application Name" 
            value={appName} 
            onChangeText={setAppName} 
            icon={AppWindow}
          />
          <InputItem 
            label="System Admin Email" 
            value={systemEmail} 
            onChangeText={setSystemEmail} 
            icon={Mail}
            keyboardType="email-address"
          />
          <InputItem 
            label="Contact Number" 
            value={contactNo} 
            onChangeText={setContactNo} 
            icon={Phone}
            keyboardType="phone-pad"
          />
        </SettingSection>

        <SettingSection title="Notification Workflow" icon={BellRing}>
          <ToggleItem 
            label="Real-time Order Alerts" 
            value={orderAlerts} 
            onValueChange={setOrderAlerts} 
            icon={Bell}
          />
          <ToggleItem 
            label="New User Registrations" 
            value={userRegs} 
            onValueChange={setUserRegs} 
            icon={Layers}
          />
          <ToggleItem 
            label="System Maintenance Updates" 
            value={sysUpdates} 
            onValueChange={setSysUpdates} 
            icon={Settings2}
          />
        </SettingSection>

        <SettingSection title="Security & Authentication" icon={ShieldCheck}>
          <ActionItem 
            label="Change Administrative Password" 
            icon={Lock} 
            onPress={() => {}}
          />
          <ToggleItem 
            label="Enable Two-Factor (2FA)" 
            value={twoFactor} 
            onValueChange={setTwoFactor} 
            icon={ShieldCheck}
          />
        </SettingSection>

        <SettingSection title="System Configuration" icon={Settings2}>
          <View style={styles.gridRow}>
            <View style={{ flex: 1 }}>
              <InputItem 
                label="Base Delivery Fee (PKR)" 
                value={deliveryFee} 
                onChangeText={setDeliveryFee} 
                icon={Truck}
                keyboardType="numeric"
              />
            </View>
            <View style={{ width: 12 }} />
            <View style={{ flex: 1 }}>
              <InputItem 
                label="Commission (%)" 
                value={commission} 
                onChangeText={setCommission} 
                icon={Percent}
                keyboardType="numeric"
              />
            </View>
          </View>
          <InputItem 
            label="Daily Order Limit per Pharmacy" 
            value={orderLimit} 
            onChangeText={setOrderLimit} 
            icon={Layers}
            keyboardType="numeric"
          />
        </SettingSection>

        <SettingSection title="Backup & Data Management" icon={Database}>
          <TouchableOpacity style={styles.backupBtn}>
            <CloudDownload size={20} color="#FFF" />
            <Text style={styles.backupText}>Initialize Cloud Backup</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.exportBtn}>
            <FileDown size={20} color={Colors.primary} />
            <Text style={styles.exportText}>Export System Reports (.csv)</Text>
          </TouchableOpacity>
        </SettingSection>

        <TouchableOpacity style={styles.saveBtn}>
          <Text style={styles.saveText}>Save System Configuration</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminSettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  section: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
  },
  sectionIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E293B',
  },
  sectionContent: {
    gap: 16,
  },
  inputWrapper: {
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
    marginLeft: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 16,
    height: 52,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1E293B',
    fontWeight: '600',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  toggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  toggleLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
  rowIcon: {
    opacity: 0.7,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  actionLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
  actionRowDanger: {
  },
  actionLabelDanger: {
    color: Colors.error,
  },
  gridRow: {
    flexDirection: 'row',
  },
  backupBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: Colors.primary,
    height: 52,
    borderRadius: 12,
    marginTop: 4,
  },
  backupText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFF',
  },
  exportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#FFF',
    height: 52,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginTop: 8,
  },
  exportText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
  },
  saveBtn: {
    backgroundColor: Colors.secondary,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.secondary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 6,
    marginTop: 10,
  },
  saveText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 0.5,
  },
});
