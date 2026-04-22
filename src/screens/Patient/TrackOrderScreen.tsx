import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming,
  withSequence,
  Easing 
} from 'react-native-reanimated';
import Svg, { Path, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import {
  Menu,
  Phone,
  MessageSquare,
  ArrowLeft,
  MapPin,
  Clock,
  PhoneCall,
  Check,
  Package,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';

const { width, height } = Dimensions.get('window');

const TIMELINE_STEPS = [
  { id: '1', title: 'Order Placed', status: 'completed', time: '12:30 PM' },
  { id: '2', title: 'Accepted by Pharmacy', status: 'completed', time: '12:35 PM' },
  { id: '3', title: 'Preparing Medicines', status: 'completed', time: '12:45 PM' },
  { id: '4', title: 'On the Way', status: 'active', time: '12:55 PM' },
  { id: '5', title: 'Delivered', status: 'pending', time: '--:--' },
];

const TrackOrderScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [riderStatus, setRiderStatus] = useState('On the way');
  
  // Animation for the rider pulse
  const pulseValue = useSharedValue(1);
  const riderPos = useSharedValue(0);

  useEffect(() => {
    pulseValue.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      ),
      -1,
      true
    );

    riderPos.value = withRepeat(
      withTiming(1, { duration: 15000, easing: Easing.linear }),
      -1,
      true
    );
  }, []);

  const animatedPulse = useAnimatedStyle(() => ({
    transform: [{ scale: pulseValue.value }],
    opacity: 2 - pulseValue.value,
  }));

  // Path for the rider (SVG Path approximation)
  const pathLength = 300; // Mock length

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.openDrawer()}
            style={styles.menuButton}
          >
            <Menu size={24} color="#1E293B" />
          </TouchableOpacity>
        </View>
        <Text style={styles.headerTitle}>Track Order</Text>
        <View style={styles.headerRight} />
      </View>


      <View style={styles.content}>
        {/* Map Section */}
        <View style={styles.mapContainer}>
          <Svg height={height * 0.4} width={width} style={styles.mapSvg}>
            {/* Grid Lines for "Map" look */}
            {[...Array(10)].map((_, i) => (
              <Path key={`h-${i}`} d={`M 0 ${i * 50} H ${width}`} stroke="#F1F5F9" strokeWidth="1" />
            ))}
            {[...Array(10)].map((_, i) => (
              <Path key={`v-${i}`} d={`M ${i * 50} 0 V ${height * 0.4}`} stroke="#F1F5F9" strokeWidth="1" />
            ))}

            {/* Route Line */}
            <Path
              d={`M ${width * 0.2} ${height * 0.1} Q ${width * 0.5} ${height * 0.05}, ${width * 0.8} ${height * 0.3}`}
              stroke={Colors.primary}
              strokeWidth="4"
              strokeDasharray="8,8"
              fill="none"
              opacity="0.3"
            />
            
            {/* Pharmacy Terminal */}
            <Circle cx={width * 0.2} cy={height * 0.1} r="8" fill={Colors.secondary} />
            
            {/* Patient Terminal */}
            <Circle cx={width * 0.8} cy={height * 0.3} r="8" fill="#EF4444" />
          </Svg>

          {/* Animated Rider Marker */}
          <View style={[styles.riderMarkerGroup, { left: width * 0.5, top: height * 0.12 }]}>
            <Animated.View style={[styles.pulseCircle, animatedPulse]} />
            <View style={styles.riderMarker}>
               <Clock size={16} color="#FFFFFF" strokeWidth={3} />
            </View>
          </View>
        </View>

        {/* Status Overlay Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <View>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusBadgeText}>{riderStatus}</Text>
              </View>
              <Text style={styles.etaText}>Arriving in 15 mins</Text>
            </View>
            <View style={styles.deliveryProgress}>
               <Text style={styles.progressPct}>75%</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.riderRow}>
            <View style={styles.riderAvatarBox}>
               <Image 
                source={{ uri: 'https://avatar.iran.liara.run/public/33' }} 
                style={styles.riderAvatar} 
               />
            </View>
            <View style={styles.riderInfo}>
               <Text style={styles.riderName}>Ahmed Khan</Text>
               <Text style={styles.riderSubtitle}>Professional Rider • 4.9 ★</Text>
            </View>
            <View style={styles.riderActions}>
              <TouchableOpacity style={styles.callButton} onPress={() => Alert.alert('Calling', 'Connecting to Ahmed...')}>
                <PhoneCall size={20} color="#FFFFFF" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.msgButton}>
                <MessageSquare size={20} color={Colors.primary} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {/* Order Timeline */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Order Progress</Text>
          </View>
          <View style={styles.timelineContainer}>
            {TIMELINE_STEPS.map((step, index) => (
              <View key={step.id} style={styles.timelineStep}>
                <View style={styles.timelineLeft}>
                  <View style={[
                    styles.timelineLine,
                    index === TIMELINE_STEPS.length - 1 && { height: 0 },
                    step.status === 'completed' ? styles.timelineLineDone : styles.timelineLinePending
                  ]} />
                  <View style={[
                    styles.timelineDot,
                    step.status === 'completed' && styles.timelineDotDone,
                    step.status === 'active' && styles.timelineDotActive,
                  ]}>
                    {step.status === 'completed' ? (
                      <Check size={12} color="#FFFFFF" strokeWidth={3} />
                    ) : step.status === 'active' ? (
                      <View style={styles.innerDotActive} />
                    ) : null}
                  </View>
                </View>
                <View style={styles.timelineRight}>
                  <Text style={[
                    styles.timelineTitle,
                    step.status === 'active' && styles.timelineTitleActive
                  ]}>{step.title}</Text>
                  <Text style={styles.timelineTime}>{step.time}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Summary Card */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
               <MapPin size={18} color={Colors.primary} />
               <View style={styles.summaryTextGroup}>
                  <Text style={styles.summaryLabel}>Delivery To</Text>
                  <Text style={styles.summaryVal}>House #42, Street 7, Islamabad</Text>
               </View>
            </View>
            <View style={[styles.summaryRow, { marginTop: 16 }]}>
               <Package size={18} color={Colors.primary} />
               <View style={styles.summaryTextGroup}>
                  <Text style={styles.summaryLabel}>From Pharmacy</Text>
                  <Text style={styles.summaryVal}>Al-Shifa Pharmacy • PKR 705</Text>
               </View>
            </View>
          </View>

          <TouchableOpacity style={styles.helpButton}>
            <Text style={styles.helpButtonText}>Need any help with this order?</Text>
          </TouchableOpacity>
          
          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default TrackOrderScreen;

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
    zIndex: 10,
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
  content: {
    flex: 1,
  },
  mapContainer: {
    height: height * 0.4,
    backgroundColor: '#FFFFFF',
    position: 'relative',
    overflow: 'hidden',
  },
  mapSvg: {
    backgroundColor: '#F8FAFC',
  },
  riderMarkerGroup: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    position: 'absolute',
  },
  riderMarker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  statusCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginTop: -40,
    marginHorizontal: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    zIndex: 20,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 6,
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10B981',
  },
  etaText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  deliveryProgress: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  progressPct: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 16,
  },
  riderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  riderAvatarBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
  },
  riderAvatar: {
    width: '100%',
    height: '100%',
  },
  riderInfo: {
    flex: 1,
    marginLeft: 12,
  },
  riderName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  riderSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  riderActions: {
    flexDirection: 'row',
    gap: 8,
  },
  callButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  msgButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0F2FE',
  },
  scrollContent: {
    padding: 16,
    paddingTop: 24,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
  },
  timelineContainer: {
    paddingLeft: 4,
    marginBottom: 24,
  },
  timelineStep: {
    flexDirection: 'row',
    height: 60,
  },
  timelineLeft: {
    width: 30,
    alignItems: 'center',
  },
  timelineLine: {
    width: 2,
    height: '100%',
    backgroundColor: '#F1F5F9',
    position: 'absolute',
    top: 20,
  },
  timelineLineDone: {
    backgroundColor: Colors.secondary,
  },
  timelineLinePending: {
    backgroundColor: '#F1F5F9',
  },
  timelineDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },
  timelineDotDone: {
    backgroundColor: Colors.secondary,
  },
  timelineDotActive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  innerDotActive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  timelineRight: {
    flex: 1,
    marginLeft: 12,
    paddingTop: -2,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#94A3B8',
  },
  timelineTitleActive: {
    color: Colors.primary,
    fontWeight: '700',
  },
  timelineTime: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  summaryTextGroup: {
    marginLeft: 12,
    flex: 1,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 4,
  },
  summaryVal: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    lineHeight: 18,
  },
  helpButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  helpButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    textDecorationLine: 'underline',
  },
});
