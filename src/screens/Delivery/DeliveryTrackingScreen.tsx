import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import {
  Truck,
  Navigation2,
  MapPin,
  Package,
  CheckCircle2,
  Phone,
  Clock,
  Navigation,
  ChevronDown,
  ChevronUp,
} from 'lucide-react-native';
import { Colors } from '../../theme/Colors';
import AppHeader from '../../components/AppHeader';

const { width, height } = Dimensions.get('window');

const DeliveryTrackingScreen = ({ navigation }: any) => {
  const [status, setStatus] = useState<'picked_up' | 'on_the_way' | 'delivered'>('on_the_way');
  const [showSummary, setShowSummary] = useState(false);

  // Mock data for the delivery
  const deliveryInfo = {
    patientName: 'Sarah Ahmed',
    address: 'Plot 24, Block C, Gulshan-e-Iqbal, Karachi',
    distance: '1.2 km',
    eta: '8 mins',
    pharmacy: 'Al-Shifa Pharmacy',
    totalPrice: 'PKR 1,250',
    notes: 'Please call before arrival. Gate code is 1234.',
  };


  const renderMapPlaceholder = () => (
    <View style={styles.mapContainer}>
      {/* This represents a stylized map background */}
      <View style={styles.mapBg}>
        <View style={styles.streetHorizontal} />
        <View style={[styles.streetHorizontal, { top: height * 0.2 }]} />
        <View style={[styles.streetHorizontal, { top: height * 0.45 }]} />
        <View style={styles.streetVertical} />
        <View style={[styles.streetVertical, { left: width * 0.4 }]} />
        <View style={[styles.streetVertical, { left: width * 0.8 }]} />
        <View style={styles.parkArea} />
      </View>

      {/* Route Line */}
      <View style={styles.routeLine} />

      {/* Markers */}
      <View style={styles.riderMarker}>
        <View style={styles.pulseCircle} />
        <View style={styles.riderIconBox}>
          <Navigation2 size={16} color="#FFF" fill="#FFF" />
        </View>
      </View>

      <View style={styles.destinationMarker}>
        <View style={styles.destinationIconBox}>
          <MapPin size={24} color={Colors.secondary} fill={Colors.secondary + '20'} />
        </View>
        <View style={styles.labelWrapper}>
          <Text style={styles.destinationLabel}>Destination</Text>
        </View>
      </View>
    </View>
  );

  const renderStatusButtons = () => (
    <View style={styles.statusContainer}>
      {[
        { id: 'picked_up', label: 'Picked Up', icon: Package },
        { id: 'on_the_way', label: 'On Way', icon: Truck },
        { id: 'delivered', label: 'Delivered', icon: CheckCircle2 },
      ].map((step) => {
        const isActive = status === step.id;
        return (
          <TouchableOpacity
            key={step.id}
            style={[
              styles.statusButton,
              isActive && styles.statusButtonActive,
            ]}
            onPress={() => setStatus(step.id as any)}
            activeOpacity={0.8}
          >
            <step.icon 
              size={18} 
              color={isActive ? '#FFF' : '#94A3B8'} 
              strokeWidth={isActive ? 2.5 : 2}
            />
            <Text style={[styles.statusButtonText, isActive && styles.statusButtonTextActive]}>
              {step.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {renderMapPlaceholder()}
      <View style={styles.absoluteHeader}>
        <AppHeader
          title="Delivery Tracking"
          showBack
          showNotification={false}
          showAvatar={false}
        />
      </View>

      <View style={styles.bottomOverlay}>
        <View style={styles.infoCard}>
          <View style={styles.infoHandle} />
          
          <View style={styles.infoMain}>
            <View style={styles.mainLeft}>
              <Text style={styles.patientName}>{deliveryInfo.patientName}</Text>
              <Text style={styles.addressText} numberOfLines={2}>
                {deliveryInfo.address}
              </Text>
            </View>
            <TouchableOpacity style={styles.callButton}>
              <Phone size={22} color={Colors.secondary} />
            </TouchableOpacity>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Clock size={16} color={Colors.textSecondary} />
              <Text style={styles.statValue}>{deliveryInfo.eta}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Navigation size={16} color={Colors.textSecondary} />
              <Text style={styles.statValue}>{deliveryInfo.distance}</Text>
            </View>
          </View>

          {renderStatusButtons()}

          <TouchableOpacity 
            style={styles.summaryToggle}
            onPress={() => setShowSummary(!showSummary)}
          >
            <Text style={styles.summaryToggleText}>Order Summary</Text>
            {showSummary ? <ChevronDown size={18} color="#94A3B8" /> : <ChevronUp size={18} color="#94A3B8" />}
          </TouchableOpacity>

          {showSummary && (
            <View style={styles.summaryContent}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Pharmacy</Text>
                <Text style={styles.summaryValue}>{deliveryInfo.pharmacy}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Total Bill</Text>
                <Text style={styles.summaryValue}>{deliveryInfo.totalPrice}</Text>
              </View>
              <View style={[styles.summaryRow, { borderBottomWidth: 0 }]}>
                <Text style={styles.summaryLabel}>Driver Notes</Text>
              </View>
              <Text style={styles.notesText}>{deliveryInfo.notes}</Text>
            </View>
          )}

          <TouchableOpacity 
            style={[styles.primaryButton, status !== 'delivered' && { backgroundColor: '#F1F5F9' }]}
            disabled={status !== 'delivered'}
          >
            <Text style={[styles.primaryButtonText, status !== 'delivered' && { color: '#94A3B8' }]}>
              Complete Delivery Work
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default DeliveryTrackingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  absoluteHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  mapContainer: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  mapBg: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#F8FAFC',
  },
  streetHorizontal: {
    position: 'absolute',
    height: 12,
    width: '100%',
    backgroundColor: '#EDF2F7',
    top: height * 0.35,
  },
  streetVertical: {
    position: 'absolute',
    width: 12,
    height: '100%',
    backgroundColor: '#EDF2F7',
    left: width * 0.25,
  },
  parkArea: {
    position: 'absolute',
    width: 100,
    height: 150,
    backgroundColor: '#DCFCE7',
    right: 40,
    top: 100,
    borderRadius: 20,
  },
  routeLine: {
    position: 'absolute',
    width: 4,
    height: height * 0.3,
    backgroundColor: Colors.primary,
    left: width * 0.4,
    top: height * 0.25,
    borderRadius: 2,
    opacity: 0.3,
  },
  riderMarker: {
    position: 'absolute',
    left: width * 0.4 - 15,
    top: height * 0.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseCircle: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary + '30',
  },
  riderIconBox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFF',
    transform: [{ rotate: '45deg' }],
  },
  destinationMarker: {
    position: 'absolute',
    left: width * 0.4 - 12,
    top: height * 0.25 - 40,
    alignItems: 'center',
  },
  destinationIconBox: {
    marginBottom: -5,
  },
  labelWrapper: {
    backgroundColor: '#FFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  destinationLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#1E293B',
    textTransform: 'uppercase',
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  infoCard: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
  },
  infoHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  infoMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  mainLeft: {
    flex: 1,
    marginRight: 10,
  },
  patientName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
  },
  callButton: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#F0FDF4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: '#E2E8F0',
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  statusContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  statusButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#F1F5F9',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statusButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  statusButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
  },
  statusButtonTextActive: {
    color: '#FFF',
  },
  summaryToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  summaryToggleText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#94A3B8',
  },
  summaryContent: {
    marginTop: 10,
    paddingTop: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  summaryLabel: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 13,
    color: '#1E293B',
    fontWeight: '700',
  },
  notesText: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
    fontStyle: 'italic',
    marginTop: 4,
    marginBottom: 10,
  },
  primaryButton: {
    backgroundColor: Colors.secondary,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  primaryButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
