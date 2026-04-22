import React, { useState } from 'react';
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
  ChevronRight,
  MapPin,
  Clock,
  FileText,
  ArrowLeft,
  CheckCircle2,
  Package,
  ShoppingBag,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';

const { width } = Dimensions.get('window');

const MOCK_MEDICINES = [
  { id: '1', name: 'Panadol CF', qty: '10x', price: 'PKR 150' },
  { id: '2', name: 'Amoxicillin 500mg', qty: '6x', price: 'PKR 420' },
  { id: '3', name: 'Brufen Syrup', qty: '1x', price: 'PKR 95' },
];

const OrderDetailsScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Pharmacy details (mock)
  const pharmacy = {
    name: 'Al-Shifa Pharmacy',
    distance: '1.2 km away',
    time: '15-20 mins',
    logo: 'https://cdn-icons-png.flaticon.com/512/883/883407.png',
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.navigate('NearbyPharmacies')}
            style={styles.menuButton}
          >
            <ArrowLeft size={24} color="#1E293B" />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerTitle}>Order Details</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Pharmacy Info Card */}
        <View style={styles.card}>
          <View style={styles.pharmacyHeader}>
            <View style={styles.logoBox}>
              <Image
                source={{ uri: pharmacy.logo }}
                style={styles.pharmacyLogo}
              />
            </View>
            <View style={styles.pharmacyInfo}>
              <Text style={styles.pharmacyName}>{pharmacy.name}</Text>
              <View style={styles.subtitleRow}>
                <MapPin size={14} color="#64748B" />
                <Text style={styles.subtitleText}>{pharmacy.distance}</Text>
                <Text style={styles.dot}> • </Text>
                <Clock size={14} color="#64748B" />
                <Text style={styles.subtitleText}>{pharmacy.time}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Prescription Preview */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Prescription</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.prescriptionRow}>
            <View style={styles.prescriptionThumbBox}>
              {/* Mock prescription image */}
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop',
                }}
                style={styles.prescriptionThumb}
              />
            </View>
            <View style={styles.prescriptionInfo}>
              <Text style={styles.prescriptionTitle}>
                Uploaded Prescription
              </Text>
              <Text style={styles.prescriptionType}>Image format (JPEG)</Text>
              <View style={styles.prescriptionActions}>
                <TouchableOpacity>
                  <Text style={styles.actionText}>View Full</Text>
                </TouchableOpacity>
                <View style={styles.vDivider} />
                <TouchableOpacity>
                  <Text style={styles.actionText}>Replace</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Medicines List */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Medicines</Text>
          <Text style={styles.itemCount}>{MOCK_MEDICINES.length} Items</Text>
        </View>
        <View style={styles.card}>
          {MOCK_MEDICINES.map((item, index) => (
            <View
              key={item.id}
              style={[
                styles.medicineItem,
                index === MOCK_MEDICINES.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View style={styles.medicineMain}>
                <Text style={styles.medicineName}>{item.name}</Text>
                <Text style={styles.medicineQty}>Quantity: {item.qty}</Text>
              </View>
              <Text style={styles.medicinePrice}>{item.price}</Text>
            </View>
          ))}
        </View>

        {/* Delivery Details */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Delivery Details</Text>
          <TouchableOpacity>
            <Text style={styles.editText}>Edit</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.card} activeOpacity={0.8}>
          <View style={styles.deliveryRow}>
            <View style={styles.deliveryIconBox}>
              <MapPin size={22} color={Colors.primary} />
            </View>
            <View style={styles.deliveryInfo}>
              <Text style={styles.addressType}>Home Address</Text>
              <Text style={styles.addressText}>
                House #42, Street 7, Sector F-10/4, Islamabad
              </Text>
            </View>
            <ChevronRight size={20} color="#94A3B8" />
          </View>
        </TouchableOpacity>

        {/* Price Breakdown */}
        <View style={styles.card}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Medicines Total</Text>
            <Text style={styles.priceVal}>PKR 665</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Delivery Fee</Text>
            <Text style={styles.priceVal}>PKR 40</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.priceRow}>
            <Text style={styles.totalLabel}>Grand Total</Text>
            <Text style={styles.totalVal}>PKR 705</Text>
          </View>
        </View>

        {/* Notes */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Order Notes</Text>
        </View>
        <View style={styles.card}>
          <View style={styles.notesRow}>
            <FileText size={18} color="#64748B" />
            <Text style={styles.notesText}>
              Leave at the front gate, please call upon arrival.
            </Text>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Footer Action */}
      <View style={styles.footer}>
        <View style={styles.footerTotalBox}>
          <Text style={styles.footerTotalLabel}>Total Amount</Text>
          <Text style={styles.footerTotalVal}>PKR 705</Text>
        </View>
        <TouchableOpacity
          style={styles.confirmButton}
          activeOpacity={0.9}
          onPress={() => setShowSuccessModal(true)}
        >
          <Text style={styles.confirmButtonText}>Confirm Order</Text>
        </TouchableOpacity>
      </View>

      {/* Success Modal */}
      <Modal visible={showSuccessModal} transparent={true} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.successCard}>
            <View style={styles.successIconBox}>
              <CheckCircle2 size={48} color="#FFFFFF" strokeWidth={2.5} />
            </View>
            <Text style={styles.successTitle}>Order Placed!</Text>
            <Text style={styles.successMsg}>
              Your order #SDP-9042 has been placed successfully and is being
              reviewed.
            </Text>

            <View style={styles.orderSummary}>
              <View style={styles.summaryRow}>
                <Package size={16} color="#64748B" />
                <Text style={styles.summaryText}>
                  Est. Delivery: 20-30 mins
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.homeButton}
              onPress={() => {
                setShowSuccessModal(false);
                navigation.navigate('HomeScreen');
              }}
            >
              <Text style={styles.homeButtonText}>Back to Home</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.trackButton}
              onPress={() => {
                setShowSuccessModal(false);
                navigation.navigate('TrackOrder');
              }}
            >
              <ShoppingBag
                size={18}
                color={Colors.primary}
                style={{ marginRight: 8 }}
              />
              <Text style={styles.trackButtonText}>Track My Order</Text>
            </TouchableOpacity>

          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default OrderDetailsScreen;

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
  headerLeft: {
    width: 44,
  },
  headerRight: {
    width: 44,
    alignItems: 'flex-end',
  },
  menuButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  headerRightButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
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
  pharmacyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoBox: {
    width: 54,
    height: 54,
    borderRadius: 12,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0F2FE',
  },
  pharmacyLogo: {
    width: 34,
    height: 34,
    resizeMode: 'contain',
  },
  pharmacyInfo: {
    flex: 1,
    marginLeft: 14,
  },
  pharmacyName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  subtitleText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
    marginLeft: 4,
  },
  dot: {
    color: '#E2E8F0',
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  itemCount: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  prescriptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prescriptionThumbBox: {
    width: 60,
    height: 60,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F8FAFC',
  },
  prescriptionThumb: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  prescriptionInfo: {
    flex: 1,
    marginLeft: 14,
  },
  prescriptionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  prescriptionType: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 6,
  },
  prescriptionActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primary,
  },
  vDivider: {
    width: 1,
    height: 10,
    backgroundColor: '#E2E8F0',
    marginHorizontal: 10,
  },
  medicineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  medicineMain: {
    flex: 1,
  },
  medicineName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  medicineQty: {
    fontSize: 12,
    color: '#64748B',
  },
  medicinePrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  editText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryIconBox: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#F0F9FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deliveryInfo: {
    flex: 1,
    marginLeft: 14,
  },
  addressType: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  addressText: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  priceVal: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  totalVal: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.primary,
  },
  notesRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  notesText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: '#4B5563',
    lineHeight: 18,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 8,
  },
  footerTotalBox: {
    flex: 1,
  },
  footerTotalLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 2,
  },
  footerTotalVal: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
  },
  confirmButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 14,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  // Success Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  successCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    padding: 32,
    alignItems: 'center',
  },
  successIconBox: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: Colors.secondary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 12,
  },
  successMsg: {
    fontSize: 15,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  orderSummary: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 16,
    width: '100%',
    marginBottom: 32,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginLeft: 8,
  },
  homeButton: {
    width: '100%',
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  homeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  trackButton: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trackButtonText: {
    color: Colors.primary,
    fontSize: 15,
    fontWeight: '700',
  },
});
