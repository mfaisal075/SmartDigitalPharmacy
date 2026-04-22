import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  Clock,
  ChevronRight,
  Package,
  CheckCircle2,
  XCircle,
  Truck,
  AlertCircle,
  Store,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';

const { width } = Dimensions.get('window');

// Mock Data
const MOCK_ORDERS = [
  {
    id: 'ORD-501',
    pharmacy: 'Al-Shifa Pharmacy',
    date: '15 Apr 2026',
    price: 'PKR 705',
    status: 'Ongoing',
    statusDetail: 'On the way',
    address: 'House #42, Street 7, Islamabad',
    logo: 'https://cdn-icons-png.flaticon.com/512/883/883407.png',
  },
  {
    id: 'ORD-482',
    pharmacy: 'CarePlus Medical',
    date: '12 Apr 2026',
    price: 'PKR 1,250',
    status: 'Completed',
    statusDetail: 'Delivered',
    address: 'F-10 Markaz, Islamabad',
    logo: 'https://cdn-icons-png.flaticon.com/512/883/883360.png',
  },
  {
    id: 'ORD-475',
    pharmacy: 'D-Watson Health',
    date: '10 Apr 2026',
    price: 'PKR 450',
    status: 'Cancelled',
    statusDetail: 'Cancelled',
    address: 'G-9 Markaz, Islamabad',
    logo: 'https://cdn-icons-png.flaticon.com/512/883/883371.png',
  },
  {
    id: 'ORD-503',
    pharmacy: 'Shaheen Chemist',
    date: '15 Apr 2026',
    price: 'PKR 980',
    status: 'Ongoing',
    statusDetail: 'Accepted',
    address: 'Blue Area, Islamabad',
    logo: 'https://cdn-icons-png.flaticon.com/512/883/883390.png',
  },
  {
    id: 'ORD-504',
    pharmacy: 'Ali Medical Store',
    date: '15 Apr 2026',
    price: 'PKR 320',
    status: 'Ongoing',
    statusDetail: 'Pending',
    address: 'E-11 Markaz, Islamabad',
    logo: 'https://cdn-icons-png.flaticon.com/512/883/883407.png',
  },
];

const TABS = ['All', 'Ongoing', 'Completed', 'Cancelled'];

const MyOrdersScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [activeTab, setActiveTab] = useState('All');
  const [loading, setLoading] = useState(true);
  const skeletonValue = new Animated.Value(0);

  useEffect(() => {
    // Simulated Loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    // Skeleton Animation Loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(skeletonValue, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.linear,
        }),
        Animated.timing(skeletonValue, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
          easing: Easing.linear,
        }),
      ])
    ).start();

    return () => clearTimeout(timer);
  }, []);

  const filteredOrders = MOCK_ORDERS.filter((order) => {
    if (activeTab === 'All') return true;
    return order.status === activeTab;
  });

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Pending':
        return { bg: '#FEF3C7', text: '#D97706', icon: AlertCircle };
      case 'Accepted':
        return { bg: '#DBEAFE', text: '#2563EB', icon: Package };
      case 'On the way':
        return { bg: '#CCFBF1', text: '#0D9488', icon: Truck };
      case 'Delivered':
        return { bg: '#DCFCE7', text: '#16A34A', icon: CheckCircle2 };
      case 'Cancelled':
        return { bg: '#FEE2E2', text: '#DC2626', icon: XCircle };
      default:
        return { bg: '#F3F4F6', text: '#4B5563', icon: Package };
    }
  };

  const renderSkeleton = () => {
    const opacity = skeletonValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0.3, 0.7],
    });

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Animated.View style={[styles.skeletonCircle, { opacity }]} />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Animated.View style={[styles.skeletonLine, { width: '60%', opacity }]} />
            <Animated.View style={[styles.skeletonLine, { width: '40%', opacity, marginTop: 8 }]} />
          </View>
        </View>
        <View style={styles.divider} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Animated.View style={[styles.skeletonLine, { width: '30%', height: 36, opacity }]} />
          <Animated.View style={[styles.skeletonLine, { width: '30%', height: 36, opacity }]} />
        </View>
      </View>
    );
  };

  const renderItem = ({ item }: { item: typeof MOCK_ORDERS[0] }) => {
    const statusStyle = getStatusStyle(item.statusDetail);
    const StatusIcon = statusStyle.icon;

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.logoContainer}>
            <Image source={{ uri: item.logo }} style={styles.pharmacyLogo} />
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.pharmacyName}>{item.pharmacy}</Text>
            <View style={styles.dateRow}>
              <Clock size={14} color="#64748B" />
              <Text style={styles.dateText}>{item.date}</Text>
            </View>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}>
            <StatusIcon size={12} color={statusStyle.text} style={{ marginRight: 4 }} />
            <Text style={[styles.statusText, { color: statusStyle.text }]}>{item.statusDetail}</Text>
          </View>
        </View>

        <View style={styles.addressRow}>
           <Text style={styles.priceText}>{item.price}</Text>
           <Text style={styles.addressText} numberOfLines={1}>{item.address}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.cardActions}>
          <TouchableOpacity 
            style={styles.detailsButton}
            onPress={() => navigation.navigate('OrderDetails')}
          >
            <Text style={styles.detailsButtonText}>View Details</Text>
          </TouchableOpacity>
          
          {item.status === 'Ongoing' && (
            <TouchableOpacity 
              style={styles.trackButton}
              onPress={() => navigation.navigate('TrackOrder')}
            >
              <Text style={styles.trackButtonText}>Track Order</Text>
              <ChevronRight size={16} color="#FFFFFF" strokeWidth={3} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
       <View style={styles.emptyIconBox}>
          <Store size={60} color="#E2E8F0" strokeWidth={1.5} />
       </View>
       <Text style={styles.emptyTitle}>No orders yet</Text>
       <Text style={styles.emptySubtitle}>Upload a prescription to get started on your healthcare journey.</Text>
       <TouchableOpacity 
        style={styles.emptyCta}
        onPress={() => navigation.navigate('UploadPrescription')}
       >
         <Text style={styles.emptyCtaText}>Upload Prescription</Text>
       </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => navigation.openDrawer()}
        >
          <Menu size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsContainer}>
        <FlatList
          horizontal
          data={TABS}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsContent}
          renderItem={({ item }) => {
            const isActive = activeTab === item;
            return (
              <TouchableOpacity
                style={[styles.tab, isActive && styles.tabActive]}
                onPress={() => setActiveTab(item)}
              >
                <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Orders List */}
      <FlatList
        data={loading ? [1, 2, 3] : filteredOrders}
        keyExtractor={(item: any) => loading ? item.toString() : item.id}
        renderItem={loading ? renderSkeleton : renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={!loading ? <EmptyState /> : null}
      />
    </SafeAreaView>
  );
};

export default MyOrdersScreen;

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
  menuButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  tabsContainer: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  tabsContent: {
    paddingHorizontal: 16,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#F1F5F9',
  },
  tabActive: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
    flexGrow: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  pharmacyLogo: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  pharmacyName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 12,
    color: '#94A3B8',
    marginLeft: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  priceText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
  },
  addressText: {
    fontSize: 12,
    color: '#64748B',
    flex: 1,
    textAlign: 'right',
    marginLeft: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 14,
  },
  cardActions: {
    flexDirection: 'row',
    gap: 10,
  },
  detailsButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  detailsButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4B5563',
  },
  trackButton: {
    flex: 1.2,
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginRight: 4,
  },
  // Skeleton Styles
  skeletonCircle: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  skeletonLine: {
    height: 12,
    backgroundColor: '#E2E8F0',
    borderRadius: 6,
  },
  // Empty State Styles
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    marginTop: 60,
  },
  emptyIconBox: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 4,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  emptyCta: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  emptyCtaText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
