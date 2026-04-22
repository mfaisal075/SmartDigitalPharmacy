import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  ChevronLeft,
  Phone,
  MapPin,
  Clock,
  Maximize2,
  CheckCircle2,
  XCircle,
  Package,
  Truck,
} from 'lucide-react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';

const { width } = Dimensions.get('window');

type RootStackParamList = {
  PharmacyOrderDetail: { orderId: string; status: string; patientName: string; price: string; distance: string; time: string };
};

const MOCK_MEDICINES = [
  { name: 'Amoxicillin 500mg', quantity: '2 Packs', price: 'PKR 24.00' },
  { name: 'Panadol Extra', quantity: '1 Pack', price: 'PKR 8.50' },
  { name: 'Vitamin C 1000mg', quantity: '1 Bottle', price: 'PKR 12.50' },
];

const PharmacyOrderDetailScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const route = useRoute<RouteProp<RootStackParamList, 'PharmacyOrderDetail'>>();
  const [modalVisible, setModalVisible] = React.useState(false);

  const prescriptionImage = 'https://images.unsplash.com/photo-1587854692152-cbe660dbbb88?w=1000&q=80';
  
  // Default values if navigated without params
  const orderData = route.params || {
    orderId: 'ORD-1234',
    patientName: 'Faisal Ahmad',
    status: 'Pending',
    price: 'PKR 45.00',
    distance: '2.5 km',
    time: '09:30 AM',
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'Pending':
        return { bg: '#FEF3C7', text: '#D97706', icon: Clock };
      case 'Accepted':
        return { bg: '#E0F2FE', text: '#0284C7', icon: CheckCircle2 };
      case 'Preparing':
        return { bg: '#F5F3FF', text: '#7C3AED', icon: Package };
      case 'Completed':
        return { bg: '#DCFCE7', text: '#16A34A', icon: Truck };
      default:
        return { bg: '#F1F5F9', text: '#64748B', icon: Clock };
    }
  };

  const statusInfo = getStatusInfo(orderData.status);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <ChevronLeft size={28} color="#1E293B" strokeWidth={2.5} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Details</Text>
        <View style={{ width: 40 }} /> {/* Spacer to keep title centered */}
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Status Badge */}
        <View style={styles.statusSection}>
          <View style={[styles.statusBadge, { backgroundColor: statusInfo.bg }]}>
            <statusInfo.icon size={16} color={statusInfo.text} style={{ marginRight: 6 }} />
            <Text style={[styles.statusText, { color: statusInfo.text }]}>Status: {orderData.status}</Text>
          </View>
          <Text style={styles.orderIdText}>Order ID: {orderData.orderId}</Text>
        </View>

        {/* Patient Info Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Patient Information</Text>
          <View style={styles.patientMain}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{orderData.patientName.charAt(0)}</Text>
            </View>
            <View style={styles.patientMeta}>
              <Text style={styles.patientNameText}>{orderData.patientName}</Text>
              <View style={styles.metaRow}>
                <Phone size={14} color="#64748B" />
                <Text style={styles.metaText}>+92 312 4567890</Text>
              </View>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.metaRow}>
            <MapPin size={16} color="#64748B" />
            <Text style={styles.addressText}>House #42, Block C, Gulberg III, Lahore</Text>
          </View>
          <View style={[styles.metaRow, { marginTop: 12 }]}>
            <Clock size={16} color="#64748B" />
            <Text style={styles.distanceText}>{orderData.distance} away • Requested at {orderData.time}</Text>
          </View>
        </View>

        {/* Prescription Section */}
        <View style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.cardTitle}>Uploaded Prescription</Text>
            <TouchableOpacity 
              style={styles.zoomButton}
              onPress={() => setModalVisible(true)}
            >
              <Maximize2 size={18} color="#2A7FFF" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity 
            style={styles.prescriptionContainer}
            onPress={() => setModalVisible(true)}
            activeOpacity={0.9}
          >
            <Image 
              source={{ uri: prescriptionImage }} 
              style={styles.prescriptionImage}
              resizeMode="cover"
            />
            <View style={styles.imageOverlay}>
              <Text style={styles.tapToZoom}>Tap to view full prescription</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Medicines List */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Medicines</Text>
          {MOCK_MEDICINES.map((med, index) => (
            <View key={index} style={styles.medicineItem}>
              <View style={styles.medInfo}>
                <Text style={styles.medName}>{med.name}</Text>
                <Text style={styles.medQty}>Qty: {med.quantity}</Text>
              </View>
              <Text style={styles.medPrice}>{med.price}</Text>
            </View>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Order Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Medicines Total</Text>
            <Text style={styles.summaryValue}>PKR 45.00</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Delivery Fee</Text>
            <Text style={styles.summaryValue}>PKR 5.00</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total Price</Text>
            <Text style={styles.totalValue}>PKR 50.00</Text>
          </View>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Action Buttons (Sticky Bottom) */}
      <View style={styles.actionContainer}>
        {orderData.status === 'Pending' && (
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.rejectButton}>
              <XCircle size={20} color="#EF4444" style={{ marginRight: 8 }} />
              <Text style={styles.rejectButtonText}>Reject</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.acceptButton}>
              <CheckCircle2 size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.acceptButtonText}>Accept Order</Text>
            </TouchableOpacity>
          </View>
        )}
        
        {orderData.status === 'Accepted' && (
          <TouchableOpacity style={styles.primaryFullButton}>
            <Package size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.primaryButtonText}>Mark as Preparing</Text>
          </TouchableOpacity>
        )}

        {orderData.status === 'Preparing' && (
          <TouchableOpacity style={[styles.primaryFullButton, { backgroundColor: '#00A896' }]}>
            <Truck size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.primaryButtonText}>Assign Delivery</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Full Screen Image Modal */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity 
            style={styles.modalCloseButton}
            onPress={() => setModalVisible(false)}
          >
            <XCircle size={32} color="#FFFFFF" />
          </TouchableOpacity>
          <Image 
            source={{ uri: prescriptionImage }} 
            style={styles.fullImage}
            resizeMode="contain"
          />
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default PharmacyOrderDetailScreen;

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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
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
  scrollContent: {
    padding: 16,
  },
  statusSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '700',
  },
  orderIdText: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 16,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  patientMain: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0F2FE',
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2A7FFF',
  },
  patientMeta: {
    marginLeft: 12,
  },
  patientNameText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13,
    color: '#64748B',
    marginLeft: 6,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 16,
  },
  addressText: {
    flex: 1,
    fontSize: 14,
    color: '#475569',
    marginLeft: 8,
    lineHeight: 20,
  },
  distanceText: {
    fontSize: 13,
    color: '#64748B',
    marginLeft: 8,
  },
  prescriptionContainer: {
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  prescriptionImage: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingVertical: 8,
    alignItems: 'center',
  },
  tapToZoom: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  zoomButton: {
    padding: 4,
  },
  medicineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  medInfo: {
    flex: 1,
  },
  medName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  medQty: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  medPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  summaryValue: {
    fontSize: 14,
    color: '#1E293B',
    fontWeight: '600',
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2A7FFF',
  },
  actionContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    padding: 16,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  rejectButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    marginRight: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#FEE2E2',
    backgroundColor: '#FFFFFF',
  },
  rejectButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#EF4444',
  },
  acceptButton: {
    flex: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#2A7FFF',
  },
  acceptButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  primaryFullButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2A7FFF',
    paddingVertical: 14,
    borderRadius: 12,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    padding: 10,
  },
  fullImage: {
    width: width,
    height: width * 1.5,
  },
});
