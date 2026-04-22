import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {
  Calendar,
  MapPin,
  ChevronRight,
  TrendingUp,
  PackageCheck,
  Search,
  History,
} from 'lucide-react-native';
import { Colors } from '../../theme/Colors';
import AppHeader from '../../components/AppHeader';

interface DeliveryRecord {
  id: string;
  patientName: string;
  address: string;
  dateTime: string;
  distance: string;
  earnings: string;
  status: 'completed' | 'cancelled';
  pharmacyName?: string;
}

const DeliveryHistoryScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<'All' | 'Completed' | 'Cancelled'>('All');

  const historyData: DeliveryRecord[] = [
    {
      id: '1',
      patientName: 'Sarah Ahmed',
      address: 'Plot 24, Block C, Gulshan-e-Iqbal',
      dateTime: '12 Apr, 3:45 PM',
      distance: '3.2 km',
      earnings: 'PKR 150',
      status: 'completed',
      pharmacyName: 'Al-Shifa Pharmacy',
    },
    {
      id: '2',
      patientName: 'Mohammad Ali',
      address: 'Street 5, DHA Phase 6',
      dateTime: '11 Apr, 1:20 PM',
      distance: '1.5 km',
      earnings: 'PKR 80',
      status: 'completed',
      pharmacyName: 'Al-Shifa Pharmacy',
    },
    {
      id: '3',
      patientName: 'Aisha Malik',
      address: 'Apartment 4B, Askari 11',
      dateTime: '10 Apr, 10:15 AM',
      distance: '4.8 km',
      earnings: 'PKR 210',
      status: 'cancelled',
      pharmacyName: 'City Care Pharmacy',
    },
    {
      id: '4',
      patientName: 'Bilal Khan',
      address: 'B-12, North Nazimabad',
      dateTime: '10 Apr, 9:30 AM',
      distance: '6.5 km',
      earnings: 'PKR 280',
      status: 'completed',
      pharmacyName: 'Al-Shifa Pharmacy',
    },
    {
      id: '5',
      patientName: 'Zainab Bibi',
      address: 'House 32, Malir Cantt',
      dateTime: '08 Apr, 5:50 PM',
      distance: '12.2 km',
      earnings: 'PKR 450',
      status: 'completed',
      pharmacyName: 'City Care Pharmacy',
    },
  ];

  const filteredData = historyData.filter(item => {
    if (activeTab === 'All') return true;
    return item.status.toLowerCase() === activeTab.toLowerCase();
  });


  const renderSummary = () => (
    <View style={styles.summaryContainer}>
      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <View style={[styles.summaryIconBox, { backgroundColor: '#EBF5FF' }]}>
            <PackageCheck size={20} color={Colors.primary} />
          </View>
          <View>
            <Text style={styles.summaryLabel}>Total Deliveries</Text>
            <Text style={styles.summaryValue}>42</Text>
          </View>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <View style={[styles.summaryIconBox, { backgroundColor: '#ECFDF5' }]}>
            <TrendingUp size={20} color={Colors.secondary} />
          </View>
          <View>
            <Text style={styles.summaryLabel}>Total Earnings</Text>
            <Text style={styles.summaryValue}>PKR 8,450</Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderFilterTabs = () => (
    <View style={styles.tabContainer}>
      {['All', 'Completed', 'Cancelled'].map((tab) => (
        <TouchableOpacity
          key={tab}
          onPress={() => setActiveTab(tab as any)}
          style={[
            styles.tab,
            activeTab === tab && styles.activeTab,
          ]}
        >
          <Text style={[
            styles.tabText,
            activeTab === tab && styles.activeTabText,
          ]}>
            {tab}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderDeliveryCard = ({ item }: { item: DeliveryRecord }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.patientName}>{item.patientName}</Text>
          <Text style={styles.pharmacyName}>{item.pharmacyName}</Text>
        </View>
        <View style={[
          styles.statusBadge,
          { backgroundColor: item.status === 'completed' ? '#ECFDF5' : '#FEF2F2' }
        ]}>
          <Text style={[
            styles.statusText,
            { color: item.status === 'completed' ? Colors.secondary : Colors.error }
          ]}>
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </Text>
        </View>
      </View>

      <View style={styles.cardBody}>
        <View style={styles.infoRow}>
          <MapPin size={14} color={Colors.textSecondary} />
          <Text style={styles.infoText} numberOfLines={1}>{item.address}</Text>
        </View>
        <View style={styles.metaGrid}>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Date & Time</Text>
            <Text style={styles.metaValue}>{item.dateTime}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Distance</Text>
            <Text style={styles.metaValue}>{item.distance}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>Earnings</Text>
            <Text style={[styles.metaValue, { color: Colors.secondary }]}>{item.earnings}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.detailsButton}>
        <Text style={styles.detailsButtonText}>View Details</Text>
        <ChevronRight size={18} color={Colors.primary} />
      </TouchableOpacity>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconBox}>
        <History size={60} color={Colors.primary} strokeWidth={1} />
      </View>
      <Text style={styles.emptyTitle}>No delivery history yet</Text>
      <Text style={styles.emptySubtitle}>Your completed and cancelled orders will appear here.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <AppHeader
        title="Delivery History"
        showDrawer
        rightElement={
          <TouchableOpacity style={styles.bellButton}>
            <Calendar size={22} color="#4B5563" />
          </TouchableOpacity>
        }
      />
      {renderSummary()}
      {renderFilterTabs()}
      
      <FlatList
        data={filteredData}
        keyExtractor={item => item.id}
        renderItem={renderDeliveryCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
      />
    </SafeAreaView>
  );
};

export default DeliveryHistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  summaryContainer: {
    paddingHorizontal: 20,
    marginTop: 8,
    marginBottom: 16,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  summaryItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  summaryIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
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
  summaryLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#F1F5F9',
    marginHorizontal: 15,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 8,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  activeTab: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  activeTabText: {
    color: '#FFF',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  pharmacyName: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  cardBody: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  infoText: {
    fontSize: 13,
    color: Colors.textSecondary,
    flex: 1,
  },
  metaGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaItem: {
    gap: 2,
  },
  metaLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#94A3B8',
    textTransform: 'uppercase',
  },
  metaValue: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F8FAFC',
    gap: 4,
  },
  detailsButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    paddingHorizontal: 40,
  },
  emptyIconBox: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
