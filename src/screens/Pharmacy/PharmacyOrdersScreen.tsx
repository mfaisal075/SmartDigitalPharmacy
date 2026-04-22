import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  Search,
  ChevronRight,
  Clock,
  MapPin,
  Calendar,
  Filter,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';

const { width } = Dimensions.get('window');

const FILTER_TABS = ['All', 'Pending', 'Accepted', 'Preparing', 'Completed'];

const MOCK_ORDERS = [
  {
    id: 'ORD-1234',
    patientName: 'Faisal Ahmad',
    time: '09:30 AM',
    date: 'Oct 24, 2023',
    distance: '2.5 km',
    price: 'PKR 45.00',
    status: 'Pending',
  },
  {
    id: 'ORD-1235',
    patientName: 'Sara Khan',
    time: '10:15 AM',
    date: 'Oct 24, 2023',
    distance: '1.2 km',
    price: 'PKR 32.50',
    status: 'Accepted',
  },
  {
    id: 'ORD-1236',
    patientName: 'Zeeshan Malik',
    time: '11:00 AM',
    date: 'Oct 24, 2023',
    distance: '4.8 km',
    price: 'PKR 120.00',
    status: 'Preparing',
  },
  {
    id: 'ORD-1237',
    patientName: 'Ayesha Bibi',
    time: '08:45 AM',
    date: 'Oct 24, 2023',
    distance: '3.1 km',
    price: 'PKR 55.20',
    status: 'Completed',
  },
  {
    id: 'ORD-1238',
    patientName: 'Mustafa Jameel',
    time: '12:30 PM',
    date: 'Oct 23, 2023',
    distance: '0.8 km',
    price: 'PKR 98.00',
    status: 'Preparing',
  },
];

const PharmacyOrdersScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending':
        return { bg: '#FEF3C7', text: '#D97706' }; // Yellow
      case 'Accepted':
        return { bg: '#E0F2FE', text: '#0284C7' }; // Blue
      case 'Preparing':
        return { bg: '#F5F3FF', text: '#7C3AED' }; // Purple
      case 'Completed':
        return { bg: '#DCFCE7', text: '#16A34A' }; // Green
      default:
        return { bg: '#F1F5F9', text: '#64748B' };
    }
  };

  const filteredOrders = MOCK_ORDERS.filter(order => {
    const matchesTab = activeTab === 'All' || order.status === activeTab;
    const matchesSearch = order.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         order.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const renderOrderItem = ({ item }: { item: typeof MOCK_ORDERS[0] }) => {
    const statusStyle = getStatusColor(item.status);
    
    return (
      <View style={styles.orderCard}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.patientName}>{item.patientName}</Text>
            <Text style={styles.orderId}>{item.id}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <Text style={[styles.statusText, { color: statusStyle.text }]}>{item.status}</Text>
          </View>
        </View>

        <View style={styles.cardContent}>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <Clock size={14} color="#94A3B8" />
              <Text style={styles.infoText}>{item.time}</Text>
            </View>
            <View style={styles.infoItem}>
              <Calendar size={14} color="#94A3B8" />
              <Text style={styles.infoText}>{item.date}</Text>
            </View>
          </View>
          
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <MapPin size={14} color="#94A3B8" />
              <Text style={styles.infoText}>{item.distance}</Text>
            </View>
            <Text style={styles.priceText}>{item.price}</Text>
          </View>
        </View>

        <View style={styles.cardDivider} />

        <TouchableOpacity 
          style={styles.detailsButton}
          onPress={() => navigation.navigate('PharmacyOrderDetail', {
            orderId: item.id,
            status: item.status,
            patientName: item.patientName,
            price: item.price,
            distance: item.distance,
            time: item.time
          })}
        >
          <Text style={styles.detailsButtonText}>View Details</Text>
          <ChevronRight size={18} color="#2A7FFF" />
        </TouchableOpacity>
      </View>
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
        <Text style={styles.headerTitle}>Orders</Text>
        <View style={{ width: 40 }} /> {/* Spacer to center title */}
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color="#94A3B8" style={{ marginRight: 10 }} />
          <TextInput
            placeholder="Search by patient name or ID"
            placeholderTextColor="#94A3B8"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsScroll}
        >
          {FILTER_TABS.map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tabItem,
                activeTab === tab && styles.activeTabItem
              ]}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText
              ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        renderItem={renderOrderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No orders found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default PharmacyOrdersScreen;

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
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
  },
  headerButton: {
    padding: 8,
    marginLeft: -8,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
    padding: 0,
  },
  tabsContainer: {
    marginBottom: 8,
  },
  tabsScroll: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  tabItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  activeTabItem: {
    backgroundColor: '#2A7FFF',
    borderColor: '#2A7FFF',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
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
    color: '#1E293B',
    marginBottom: 2,
  },
  orderId: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  cardContent: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  infoText: {
    fontSize: 13,
    color: '#64748B',
    marginLeft: 6,
    fontWeight: '500',
  },
  priceText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2A7FFF',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 12,
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  detailsButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A7FFF',
    marginRight: 4,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '500',
  },
});
