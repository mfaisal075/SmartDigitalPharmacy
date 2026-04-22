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
  Store,
  Eye,
  CheckCircle2,
  XCircle,
  Plus,
  MapPin,
  Phone,
  User,
  Ban,
} from 'lucide-react-native';
import AppHeader from '../../components/AppHeader';
import { Colors } from '../../theme/Colors';

const { width } = Dimensions.get('window');

interface PharmacyItem {
  id: string;
  name: string;
  ownerName: string;
  phone: string;
  address: string;
  status: 'verified' | 'pending' | 'blocked';
}

const mockPharmacies: PharmacyItem[] = [
  { 
    id: '1', 
    name: 'MediCare Pharmacy', 
    ownerName: 'John Doe', 
    phone: '+92 300 1234567', 
    address: 'DHA Phase 6, Karachi', 
    status: 'verified' 
  },
  { 
    id: '2', 
    name: 'HealthFirst Drugs', 
    ownerName: 'Sarah Smith', 
    phone: '+92 300 7654321', 
    address: 'Gulshan Block 4, Karachi', 
    status: 'pending' 
  },
  { 
    id: '3', 
    name: 'Unity Health', 
    ownerName: 'David Lee', 
    phone: '+92 311 2223334', 
    address: 'F-10 Markaz, Islamabad', 
    status: 'verified' 
  },
  { 
    id: '4', 
    name: 'City Pharma', 
    ownerName: 'Emily Davis', 
    phone: '+92 345 5556667', 
    address: 'Mall Road, Lahore', 
    status: 'blocked' 
  },
  { 
    id: '5', 
    name: 'LifeCare Medicines', 
    ownerName: 'Robert Wilson', 
    phone: '+92 321 0009988', 
    address: 'North Nazimabad, Karachi', 
    status: 'pending' 
  },
  { 
    id: '6', 
    name: 'Al-Shifa Pharmacy', 
    ownerName: 'Ahmed Khan', 
    phone: '+92 333 4445556', 
    address: 'Peshawar Road, Rawalpindi', 
    status: 'verified' 
  },
];

const AdminPharmaciesScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Verified', 'Pending', 'Blocked'];

  const filteredPharmacies = useMemo(() => {
    return mockPharmacies.filter(pharmacy => {
      const matchSearch = pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pharmacy.ownerName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchFilter = activeFilter === 'All' || 
                         (activeFilter === 'Verified' && pharmacy.status === 'verified') ||
                         (activeFilter === 'Pending' && pharmacy.status === 'pending') ||
                         (activeFilter === 'Blocked' && pharmacy.status === 'blocked');
      return matchSearch && matchFilter;
    });
  }, [searchQuery, activeFilter]);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'verified': return { color: Colors.success, label: 'Verified', bgColor: '#ECFDF5' };
      case 'pending': return { color: Colors.warning, label: 'Pending Approval', bgColor: '#FFFBEB' };
      case 'blocked': return { color: Colors.error, label: 'Blocked', bgColor: '#FEF2F2' };
      default: return { color: '#64748B', label: status, bgColor: '#F8FAFC' };
    }
  };

  const renderPharmacyCard = ({ item }: { item: PharmacyItem }) => {
    const config = getStatusConfig(item.status);
    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.headerLeft}>
            <View style={[styles.logoPlaceholder, { backgroundColor: Colors.primary + '10' }]}>
              <Store size={24} color={Colors.primary} />
            </View>
            <View style={styles.titleSection}>
              <Text style={styles.pharmacyName} numberOfLines={1}>{item.name}</Text>
              <View style={[styles.statusBadge, { backgroundColor: config.bgColor }]}>
                <Text style={[styles.statusText, { color: config.color }]}>{config.label}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.cardBody}>
          <View style={styles.infoRow}>
            <User size={14} color="#94A3B8" />
            <Text style={styles.infoText}>Owner: <Text style={styles.boldText}>{item.ownerName}</Text></Text>
          </View>
          <View style={styles.infoRow}>
            <Phone size={14} color="#94A3B8" />
            <Text style={styles.infoText}>{item.phone}</Text>
          </View>
          <View style={styles.infoRow}>
            <MapPin size={14} color="#94A3B8" />
            <Text style={styles.infoText} numberOfLines={1}>{item.address}</Text>
          </View>
        </View>

        <View style={styles.cardActions}>
          <TouchableOpacity style={styles.mainActionBtn}>
            <Eye size={16} color={Colors.primary} />
            <Text style={styles.mainActionText}>View Details</Text>
          </TouchableOpacity>
          
          <View style={styles.divider} />
          
          <View style={styles.secondaryActions}>
            {item.status === 'pending' ? (
              <>
                <TouchableOpacity style={styles.iconActionBtn}>
                  <CheckCircle2 size={20} color={Colors.success} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconActionBtn}>
                  <XCircle size={20} color={Colors.error} />
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity style={styles.iconActionBtn}>
                <Ban size={20} color={item.status === 'blocked' ? Colors.success : Colors.error} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <AppHeader title="Pharmacies" showDrawer />
      
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Search size={20} color="#94A3B8" />
          <TextInput
            placeholder="Search pharmacies or owners..."
            placeholderTextColor="#94A3B8"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <View style={styles.filterSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setActiveFilter(filter)}
              style={[
                styles.filterChip,
                activeFilter === filter && styles.filterChipActive
              ]}
            >
              <Text style={[
                styles.filterText,
                activeFilter === filter && styles.filterTextActive
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredPharmacies}
        keyExtractor={(item) => item.id}
        renderItem={renderPharmacyCard}
        contentContainerStyle={styles.listPadding}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Store size={60} color="#CBD5E1" strokeWidth={1} />
            <Text style={styles.emptyTitle}>No pharmacies found</Text>
            <Text style={styles.emptySubtitle}>Try adjusting your search filters</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.fab} activeOpacity={0.8}>
        <Plus size={24} color="#FFF" strokeWidth={3} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default AdminPharmaciesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  searchSection: {
    paddingHorizontal: 20,
    marginTop: 8,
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
  filterSection: {
    marginBottom: 8,
  },
  filterScroll: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    gap: 10,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  filterTextActive: {
    color: '#FFF',
  },
  listPadding: {
    paddingHorizontal: 20,
    paddingBottom: 100,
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
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  logoPlaceholder: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  titleSection: {
    flex: 1,
  },
  pharmacyName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  cardBody: {
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
    gap: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  boldText: {
    color: '#1E293B',
    fontWeight: '700',
  },
  cardActions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
  },
  mainActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
  },
  mainActionText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primary,
  },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: '#F1F5F9',
    marginHorizontal: 16,
  },
  secondaryActions: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
  },
  iconActionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F8FAFC',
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
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
});
