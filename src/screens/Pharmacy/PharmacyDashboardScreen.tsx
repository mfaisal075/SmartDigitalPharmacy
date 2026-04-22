import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  Bell,
  ShoppingBag,
  Clock,
  ClipboardCheck,
  MapPin,
  Package,
  CheckCircle2,
  XCircle,
  FileText,
  User,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';

const { width } = Dimensions.get('window');

const STAT_CARDS = [
  {
    id: 'total',
    label: 'Total Orders',
    count: '128',
    icon: ShoppingBag,
    color: '#2A7FFF',
    bg: '#F0F7FF',
  },
  {
    id: 'pending',
    label: 'Pending',
    count: '12',
    icon: Clock,
    color: '#00A896',
    bg: '#F0FDF4',
  },
  {
    id: 'completed',
    label: 'Completed',
    count: '116',
    icon: ClipboardCheck,
    color: '#10B981',
    bg: '#ECFDF5',
  },
];

const MOCK_ORDERS = [
  {
    id: '1',
    patientName: 'Faisal Ahmad',
    distance: '2.5 km away',
    time: '5 mins ago',
    image:
      'https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?w=200&q=80', // Prescription preview
    urgency: 'Standard',
  },
  {
    id: '2',
    patientName: 'Sara Khan',
    distance: '1.2 km away',
    time: '12 mins ago',
    image:
      'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=200&q=80',
    urgency: 'Express',
  },
  {
    id: '3',
    patientName: 'Zeeshan Malik',
    distance: '4.8 km away',
    time: '25 mins ago',
    image:
      'https://images.unsplash.com/photo-1576091160550-217359f4ecf8?w=200&q=80',
    urgency: 'Standard',
  },
];

const PharmacyDashboardScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();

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
        <Text style={styles.headerTitle}>Dashboard</Text>
        <TouchableOpacity style={styles.notificationButton}>
          <Bell size={22} color="#1E293B" />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Welcome Back, Faisal 🏥</Text>
          <Text style={styles.welcomeSubtitle}>
            Al-Shifa Pharmacy is currently online
          </Text>
        </View>

        {/* Status Summary */}
        <View style={styles.statsContainer}>
          {STAT_CARDS.map(card => (
            <View
              key={card.id}
              style={[styles.statCard, { backgroundColor: '#FFFFFF' }]}
            >
              <View style={[styles.statIconBox, { backgroundColor: card.bg }]}>
                <card.icon size={20} color={card.color} />
              </View>
              <Text style={styles.statCount}>{card.count}</Text>
              <Text style={styles.statLabel}>{card.label}</Text>
            </View>
          ))}
        </View>

        {/* Incoming Orders Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>New Orders</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('PharmacyOrders')}
          >
            <Text style={styles.seeAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.ordersList}>
          {MOCK_ORDERS.map(order => (
            <TouchableOpacity
              key={order.id}
              style={styles.orderCard}
              activeOpacity={0.9}
              onPress={() =>
                navigation.navigate('PharmacyOrderDetail', {
                  orderId: order.id,
                  status: 'Pending', // Dashboard shows new orders
                  patientName: order.patientName,
                  price: 'PKR 45.00', // Mock price for dashboard
                  distance: order.distance,
                  time: order.time,
                })
              }
            >
              <View style={styles.orderTop}>
                <View style={styles.orderMainInfo}>
                  <Text style={styles.patientName}>{order.patientName}</Text>
                  <View style={styles.orderMetaRow}>
                    <MapPin size={12} color="#64748B" />
                    <Text style={styles.orderMetaText}>{order.distance}</Text>
                    <Text style={styles.dot}>•</Text>
                    <Clock size={12} color="#64748B" />
                    <Text style={styles.orderMetaText}>{order.time}</Text>
                  </View>
                  <View
                    style={[
                      styles.urgencyBadge,
                      {
                        backgroundColor:
                          order.urgency === 'Express' ? '#FEF2F2' : '#F0F9FF',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.urgencyText,
                        {
                          color:
                            order.urgency === 'Express' ? '#EF4444' : '#2A7FFF',
                        },
                      ]}
                    >
                      {order.urgency} Order
                    </Text>
                  </View>
                </View>

                <View style={styles.prescriptionPreview}>
                  <Image
                    source={{ uri: order.image }}
                    style={styles.previewImg}
                  />
                  <View style={styles.previewOverlay}>
                    <FileText size={14} color="#FFFFFF" />
                  </View>
                </View>
              </View>

              <View style={styles.divider} />

              <View style={styles.orderActions}>
                <TouchableOpacity style={styles.rejectButton}>
                  <XCircle
                    size={18}
                    color="#EF4444"
                    style={{ marginRight: 6 }}
                  />
                  <Text style={styles.rejectText}>Reject</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.acceptButton}>
                  <CheckCircle2
                    size={18}
                    color="#FFFFFF"
                    style={{ marginRight: 6 }}
                  />
                  <Text style={styles.acceptText}>Accept Order</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
        </View>
        <View style={styles.quickActionsGrid}>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionIcon, { backgroundColor: '#F0F7FF' }]}>
              <Package size={22} color="#2A7FFF" />
            </View>
            <Text style={styles.actionLabel}>Inventory</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionIcon, { backgroundColor: '#F0FDF4' }]}>
              <ClipboardCheck size={22} color="#00A896" />
            </View>
            <Text style={styles.actionLabel}>Reports</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionItem}>
            <View style={[styles.actionIcon, { backgroundColor: '#FFF7ED' }]}>
              <User size={22} color="#EA580C" />
            </View>
            <Text style={styles.actionLabel}>Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default PharmacyDashboardScreen;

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
  notificationButton: {
    padding: 8,
    marginRight: -8,
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    backgroundColor: '#EF4444',
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  welcomeSection: {
    padding: 20,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  statCard: {
    width: (width - 48) / 3,
    padding: 12,
    borderRadius: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    alignItems: 'center',
  },
  statIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statCount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '700',
    textAlign: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A7FFF',
  },
  ordersList: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  orderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 15,
    elevation: 3,
  },
  orderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  orderMainInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 6,
  },
  orderMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  orderMetaText: {
    fontSize: 12,
    color: '#94A3B8',
    marginLeft: 4,
    fontWeight: '600',
  },
  dot: {
    fontSize: 14,
    color: '#CBD5E1',
    marginHorizontal: 8,
  },
  urgencyBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  urgencyText: {
    fontSize: 11,
    fontWeight: '800',
  },
  prescriptionPreview: {
    width: 64,
    height: 80,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#F1F5F9',
  },
  previewImg: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  previewOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: 'rgba(30, 41, 59, 0.6)',
    padding: 4,
    borderBottomRightRadius: 10,
    borderTopLeftRadius: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 16,
  },
  orderActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rejectButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    marginRight: 10,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#FEF2F2',
    backgroundColor: '#FFFFFF',
  },
  rejectText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#EF4444',
  },
  acceptButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#2A7FFF',
    shadowColor: '#2A7FFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  acceptText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  actionItem: {
    width: (width - 48) / 3,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#475569',
  },
});
