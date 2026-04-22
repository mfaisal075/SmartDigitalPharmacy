import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  Search,
  ShoppingBag,
  Eye,
  Settings,
  Calendar,
  Clock,
  User,
  Store,
  CreditCard,
} from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';
import { Colors } from '../../theme/Colors';

const { width } = Dimensions.get('window');

interface OrderItem {
  id: string;
  patientName: string;
  pharmacyName: string;
  totalPrice: string;
  dateTime: string;
  status: 'pending' | 'accepted' | 'preparing' | 'on_the_way' | 'delivered' | 'cancelled';
}

const mockOrders: OrderItem[] = [
  { id: 'ORD-8241', patientName: 'Sarah Jenkins', pharmacyName: 'Central Health Pharmacy', totalPrice: 'PKR 1,450', dateTime: '24 Oct 2023, 11:30 AM', status: 'pending' },
  { id: 'ORD-8239', patientName: 'James Wilson', pharmacyName: 'Al-Shifa Pharmacy', totalPrice: 'PKR 850', dateTime: '24 Oct 2023, 10:15 AM', status: 'on_the_way' },
  { id: 'ORD-8235', patientName: 'Maria Garcia', pharmacyName: 'City Care Pharmacy', totalPrice: 'PKR 2,120', dateTime: '23 Oct 2023, 05:45 PM', status: 'delivered' },
  { id: 'ORD-8230', patientName: 'Robert Brown', pharmacyName: 'MediCare Plus', totalPrice: 'PKR 1,100', dateTime: '23 Oct 2023, 02:20 PM', status: 'preparing' },
  { id: 'ORD-8228', patientName: 'Linda Davis', pharmacyName: 'Central Health Pharmacy', totalPrice: 'PKR 3,500', dateTime: '23 Oct 2023, 11:00 AM', status: 'accepted' },
  { id: 'ORD-8225', patientName: 'Thomas Miller', pharmacyName: 'Al-Shifa Pharmacy', totalPrice: 'PKR 600', dateTime: '22 Oct 2023, 04:30 PM', status: 'cancelled' },
  { id: 'ORD-8220', patientName: 'Alice Wong', pharmacyName: 'City Care Pharmacy', totalPrice: 'PKR 1,750', dateTime: '22 Oct 2023, 01:15 PM', status: 'delivered' },
];

const AdminOrdersScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Pending', 'Accepted', 'Preparing', 'On the Way', 'Delivered', 'Cancelled'];

  const filteredOrders = useMemo(() => {
    return mockOrders.filter(order => {
      const matchSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          order.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          order.pharmacyName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchTab = activeTab === 'All' || 
                       (activeTab === 'On the Way' ? order.status === 'on_the_way' : order.status.toLowerCase() === activeTab.toLowerCase());
      return matchSearch && matchTab;
    });
  }, [searchQuery, activeTab]);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending': return { color: Colors.warning, bg: '#FFFBEB' };
      case 'accepted': return { color: Colors.primary, bg: '#EBF5FF' };
      case 'preparing': return { color: '#8B5CF6', bg: '#F5F3FF' };
      case 'on_the_way': return { color: Colors.secondary, bg: '#ECFDF5' };
      case 'delivered': return { color: Colors.success, bg: '#F0FDF4' };
      case 'cancelled': return { color: Colors.error, bg: '#FEF2F2' };
      default: return { color: '#64748B', bg: '#F8FAFC' };
    }
  };

  const renderOrderCard = ({ item }: { item: OrderItem }) => {
    const config = getStatusConfig(item.status);
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.idSection}>
            <Text style={styles.orderId}>{item.id}</Text>
            <View style={[styles.statusBadge, { backgroundColor: config.bg }]}>
              <Text style={[styles.statusText, { color: config.color }]}>
                {item.status.replace(/_/g, ' ').toUpperCase()}
              </Text>
            </View>
          </View>
          <View style={styles.priceSection}>
            <Text style={styles.priceLabel}>Total Price</Text>
            <Text style={styles.priceValue}>{item.totalPrice}</Text>
          </View>
        </View>

        <View style={styles.cardBody}>
          <View style={styles.infoRow}>
            <View style={styles.infoItem}>
              <User size={14} color="#94A3B8" />
              <Text style={styles.infoLabel}>Patient</Text>
              <Text style={styles.infoValue} numberOfLines={1}>{item.patientName}</Text>
            </View>
            <View style={styles.infoDivider} />
            <View style={styles.infoItem}>
              <Store size={14} color="#94A3B8" />
              <Text style={styles.infoLabel}>Pharmacy</Text>
              <Text style={styles.infoValue} numberOfLines={1}>{item.pharmacyName}</Text>
            </View>
          </View>

          <View style={styles.timeRow}>
            <Calendar size={14} color="#94A3B8" />
            <Text style={styles.timeText}>{item.dateTime}</Text>
          </View>
        </View>

        <View style={styles.cardActions}>
          <TouchableOpacity style={styles.viewDetailsBtn}>
            <Text style={styles.viewDetailsText}>View Details</Text>
            <Eye size={16} color="#FFF" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.overrideBtn}>
            <Settings size={20} color="#64748B" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <AppHeader title="Orders" showDrawer />
      
      <View style={styles.tabSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScroll}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab
              ]}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText
              ]}>
                {tab}
              </Text>
              {activeTab === tab && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Search size={20} color="#94A3B8" />
          <TextInput
            placeholder="Search by ID, patient, or pharmacy..."
            placeholderTextColor="#94A3B8"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrderCard}
        contentContainerStyle={styles.listPadding}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <ShoppingBag size={60} color="#CBD5E1" strokeWidth={1} />
            <Text style={styles.emptyTitle}>No orders matched</Text>
            <Text style={styles.emptySubtitle}>Try adjusting your status filter or search query</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default AdminOrdersScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  tabSection: {
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  tabScroll: {
    paddingHorizontal: 20,
    gap: 30,
    height: 50,
    alignItems: 'center',
  },
  tab: {
    height: '100%',
    justifyContent: 'center',
    position: 'relative',
  },
  activeTab: {
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94A3B8',
  },
  activeTabText: {
    color: Colors.primary,
    fontWeight: '700',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: Colors.primary,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  searchSection: {
    paddingHorizontal: 20,
    marginTop: 16,
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    borderRadius: 16,
    height: 54,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: '#1E293B',
  },
  listPadding: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  idSection: {
    gap: 6,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E293B',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
  },
  priceSection: {
    alignItems: 'flex-end',
  },
  priceLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#94A3B8',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  priceValue: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.secondary,
  },
  cardBody: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoItem: {
    flex: 1,
    gap: 2,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#94A3B8',
    textTransform: 'uppercase',
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1E293B',
  },
  infoDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 12,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  cardActions: {
    flexDirection: 'row',
    gap: 12,
  },
  viewDetailsBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: Colors.primary,
    height: 48,
    borderRadius: 14,
  },
  viewDetailsText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFF',
  },
  overrideBtn: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 20,
  },
});
