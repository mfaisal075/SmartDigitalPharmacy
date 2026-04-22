import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  StatusBar,
  SafeAreaView,
  Image,
  ScrollView,
} from 'react-native';
import {
  MapPin,
  Clock,
  ArrowRight,
  Truck,
  Package,
  ChevronRight,
} from 'lucide-react-native';
import { Colors } from '../../theme/Colors';
import AppHeader from '../../components/AppHeader';

interface Order {
  id: string;
  patientName: string;
  address: string;
  distance: string;
  eta: string;
  pharmacyName?: string;
  status: 'assigned' | 'on_the_way';
}

const AssignedOrdersScreen = ({ navigation }: any) => {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      patientName: 'Sarah Ahmed',
      address: 'Plot 24, Block C, Gulshan-e-Iqbal',
      distance: '3.2 km',
      eta: '12 mins',
      pharmacyName: 'Al-Shifa Pharmacy',
      status: 'on_the_way',
    },
    {
      id: '2',
      patientName: 'Mohammad Ali',
      address: 'Street 5, DHA Phase 6',
      distance: '1.5 km',
      eta: '8 mins',
      pharmacyName: 'Al-Shifa Pharmacy',
      status: 'assigned',
    },
    {
      id: '3',
      patientName: 'Aisha Malik',
      address: 'Apartment 4B, Askari 11',
      distance: '4.8 km',
      eta: '18 mins',
      pharmacyName: 'City Care Pharmacy',
      status: 'assigned',
    },
    {
      id: '4',
      patientName: 'Bilal Khan',
      address: 'B-12, North Nazimabad',
      distance: '6.5 km',
      eta: '25 mins',
      pharmacyName: 'City Care Pharmacy',
      status: 'assigned',
    },
  ]);

  const activeDelivery = orders.find(o => o.status === 'on_the_way');
  const assignedOrders = orders.filter(o => o.status === 'assigned');


  const renderActiveCard = () => {
    if (!activeDelivery) return null;

    return (
      <View style={styles.activeCardContainer}>
        <Text style={styles.sectionTitle}>Active Delivery</Text>
        <View style={styles.activeCard}>
          <View style={styles.activeCardHeader}>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>On the way</Text>
            </View>
            <Text style={styles.distanceBadge}>{activeDelivery.distance}</Text>
          </View>

          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{activeDelivery.patientName}</Text>
            <View style={styles.deliveryRow}>
              <MapPin size={16} color={Colors.textSecondary} />
              <Text style={styles.addressText} numberOfLines={1}>
                {activeDelivery.address}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('DeliveryTracking')}
          >
            <Text style={styles.buttonText}>Continue Delivery</Text>
            <ArrowRight size={20} color="#FFF" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderOrderCard = ({ item }: { item: Order }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderCardMain}>
        <View style={styles.orderHeader}>
          <Text style={styles.orderPatientName}>{item.patientName}</Text>
          <View style={styles.metaRow}>
            <Clock size={14} color={Colors.textSecondary} />
            <Text style={styles.metaText}>{item.eta}</Text>
          </View>
        </View>

        <View style={styles.orderBody}>
          <View style={styles.deliveryRow}>
            <MapPin size={14} color={Colors.textSecondary} />
            <Text style={styles.orderAddress} numberOfLines={1}>
              {item.address}
            </Text>
          </View>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Distance</Text>
              <Text style={styles.infoValue}>{item.distance}</Text>
            </View>
            {item.pharmacyName && (
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Pharmacy</Text>
                <Text style={styles.infoValue}>{item.pharmacyName}</Text>
              </View>
            )}
          </View>
        </View>

        <TouchableOpacity
          style={styles.secondaryButton}
          activeOpacity={0.7}
          onPress={() => navigation.navigate('DeliveryTracking')}
        >
          <Truck size={18} color="#FFF" />
          <Text style={styles.secondaryButtonText}>Start Delivery</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.illustrationPlaceholder}>
        <Package size={80} color={Colors.primary} strokeWidth={1} />
      </View>
      <Text style={styles.emptyTitle}>No assigned deliveries</Text>
      <Text style={styles.emptySubtitle}>
        You will see orders here when assigned
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <AppHeader
        showLogo
        showDrawer
        showNotification
        showAvatar
      />
      
      <FlatList
        data={assignedOrders}
        keyExtractor={item => item.id}
        renderItem={renderOrderCard}
        ListHeaderComponent={renderActiveCard}
        ListEmptyComponent={assignedOrders.length === 0 ? renderEmptyState : null}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default AssignedOrdersScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 10,
    marginBottom: 12,
  },
  activeCardContainer: {
    marginBottom: 24,
  },
  activeCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 6,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  activeCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF5FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    marginRight: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  distanceBadge: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  patientInfo: {
    marginBottom: 20,
  },
  patientName: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 6,
    flex: 1,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  orderCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    overflow: 'hidden',
  },
  orderCardMain: {
    padding: 16,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderPatientName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  orderBody: {
    marginBottom: 16,
  },
  orderAddress: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 6,
    flex: 1,
  },
  infoGrid: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 20,
  },
  infoItem: {
    gap: 2,
  },
  infoLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94A3B8',
    textTransform: 'uppercase',
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  secondaryButton: {
    backgroundColor: Colors.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  secondaryButtonText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    paddingHorizontal: 40,
  },
  illustrationPlaceholder: {
    width: 160,
    height: 160,
    backgroundColor: '#F0F7FF',
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
});
