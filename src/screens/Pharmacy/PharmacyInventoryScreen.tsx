import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  TextInput,
  Dimensions,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  Search,
  Filter,
  Edit3,
  Plus,
  Package,
  AlertCircle,
  XCircle,
  CheckCircle2,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const MOCK_INVENTORY = [
  { id: '1', name: 'Amoxicillin 500mg', category: 'Antibiotics', stock: 120, price: 'PKR 24.00' },
  { id: '2', name: 'Panadol Extra', category: 'Pain Relief', stock: 15, price: 'PKR 8.50' },
  { id: '3', name: 'Vitamin C 1000mg', category: 'Supplements', stock: 85, price: 'PKR 12.50' },
  { id: '4', name: 'Omeprazole 20mg', category: 'Digestive', stock: 0, price: 'PKR 18.00' },
  { id: '5', name: 'Loratadine 10mg', category: 'Allergy', stock: 45, price: 'PKR 15.20' },
  { id: '6', name: 'Metformin 500mg', category: 'Diabetes', stock: 8, price: 'PKR 22.00' },
  { id: '7', name: 'Amlodipine 5mg', category: 'Blood Pressure', stock: 60, price: 'PKR 19.50' },
];

const FILTER_OPTIONS = ['All', 'In Stock', 'Low Stock', 'Out of Stock'];

const PharmacyInventoryScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { label: 'Out of Stock', color: '#EF4444', icon: XCircle, bg: '#FEF2F2' };
    if (stock <= 20) return { label: 'Low Stock', color: '#F59E0B', icon: AlertCircle, bg: '#FFFBEB' };
    return { label: 'In Stock', color: '#00A896', icon: CheckCircle2, bg: '#F0FDF4' };
  };

  const filteredData = MOCK_INVENTORY.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const status = getStockStatus(item.stock).label;
    const matchesFilter = activeFilter === 'All' || status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const renderMedicineItem = ({ item }: { item: typeof MOCK_INVENTORY[0] }) => {
    const status = getStockStatus(item.stock);
    return (
      <View style={styles.medicineCard}>
        <View style={styles.cardInfo}>
          <View style={styles.nameRow}>
            <Text style={styles.medicineName}>{item.name}</Text>
            <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
              <status.icon size={12} color={status.color} style={{ marginRight: 4 }} />
              <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
            </View>
          </View>
          <Text style={styles.categoryText}>{item.category}</Text>
          <View style={styles.priceStockRow}>
            <View style={styles.metricItem}>
              <Package size={14} color="#64748B" />
              <Text style={styles.metricText}>{item.stock} in stock</Text>
            </View>
            <Text style={styles.priceText}>{item.price}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.editButton}>
          <Edit3 size={18} color="#2A7FFF" />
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
        <Text style={styles.headerTitle}>Inventory</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Search size={20} color="#94A3B8" style={{ marginRight: 10 }} />
          <TextInput
            placeholder="Search medicines..."
            placeholderTextColor="#94A3B8"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Filters */}
        <View style={styles.filterWrapper}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
            {FILTER_OPTIONS.map(filter => (
              <TouchableOpacity
                key={filter}
                onPress={() => setActiveFilter(filter)}
                style={[
                  styles.filterTab,
                  activeFilter === filter && styles.activeFilterTab
                ]}
              >
                <Text style={[
                  styles.filterTabText,
                  activeFilter === filter && styles.activeFilterTabText
                ]}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Inventory List */}
        <FlatList
          data={filteredData}
          renderItem={renderMedicineItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Package size={48} color="#E2E8F0" />
              <Text style={styles.emptyText}>No medicines found</Text>
            </View>
          }
        />
      </View>

      {/* FAB */}
      <TouchableOpacity style={styles.fab}>
        <Plus size={30} color="#FFFFFF" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default PharmacyInventoryScreen;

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
  content: {
    flex: 1,
    paddingTop: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
    padding: 0,
  },
  filterWrapper: {
    marginBottom: 16,
  },
  filterScroll: {
    paddingHorizontal: 16,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 8,
  },
  activeFilterTab: {
    backgroundColor: '#2A7FFF',
    borderColor: '#2A7FFF',
  },
  filterTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  activeFilterTabText: {
    color: '#FFFFFF',
  },
  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  medicineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  medicineName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    flex: 1,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  categoryText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: 12,
  },
  priceStockRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metricItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
    marginLeft: 6,
  },
  priceText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#2A7FFF',
  },
  editButton: {
    marginLeft: 16,
    padding: 8,
    backgroundColor: '#F0F7FF',
    borderRadius: 10,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#2A7FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#2A7FFF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '600',
    marginTop: 12,
  },
});
