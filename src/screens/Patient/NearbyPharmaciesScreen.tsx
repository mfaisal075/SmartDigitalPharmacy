import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  Star,
  MapPin,
  Clock,
  CircleDollarSign,
  ChevronRight,
  Filter,
  Search,
  ArrowLeft,
  Store,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';

const { width } = Dimensions.get('window');

const PHARMACIES = [
  {
    id: '1',
    name: 'Al-Shifa Pharmacy',
    distance: '1.2 km',
    deliveryFee: 'PKR 40',
    deliveryTime: '15-20 mins',
    rating: 4.8,
    isBestChoice: true,
    logo: 'https://cdn-icons-png.flaticon.com/512/883/883407.png',
  },
  {
    id: '2',
    name: 'CarePlus Medical',
    distance: '2.5 km',
    deliveryFee: 'PKR 60',
    deliveryTime: '25-30 mins',
    rating: 4.6,
    isBestChoice: false,
    logo: 'https://cdn-icons-png.flaticon.com/512/883/883360.png',
  },
  {
    id: '3',
    name: 'D-Watson Health',
    distance: '3.1 km',
    deliveryFee: 'PKR 80',
    deliveryTime: '30-40 mins',
    rating: 4.5,
    isBestChoice: false,
    logo: 'https://cdn-icons-png.flaticon.com/512/883/883371.png',
  },
  {
    id: '4',
    name: 'Shaheen Chemist',
    distance: '4.0 km',
    deliveryFee: 'PKR 100',
    deliveryTime: '40-50 mins',
    rating: 4.7,
    isBestChoice: false,
    logo: 'https://cdn-icons-png.flaticon.com/512/883/883390.png',
  },
];

const FilterPill = ({ label, active, onPress }: any) => (
  <TouchableOpacity
    style={[styles.filterPill, active && styles.filterPillActive]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Text style={[styles.filterLabel, active && styles.filterLabelActive]}>
      {label}
    </Text>
  </TouchableOpacity>
);

const SkeletonCard = () => {
  const animatedValue = new Animated.Value(0);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const opacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.pharmacyCard}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Animated.View style={[styles.skeletonLogo, { opacity }]} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Animated.View style={[styles.skeletonTitle, { opacity }]} />
          <Animated.View style={[styles.skeletonSubtitle, { opacity }]} />
        </View>
      </View>
      <View style={styles.skeletonStatsRow}>
        <Animated.View style={[styles.skeletonStat, { opacity }]} />
        <Animated.View style={[styles.skeletonStat, { opacity }]} />
        <Animated.View style={[styles.skeletonStat, { opacity }]} />
      </View>
    </View>
  );
};

const NearbyPharmaciesScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('Distance');

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const renderPharmacyCard = ({ item }: { item: typeof PHARMACIES[0] }) => (
    <View style={styles.pharmacyCard}>
      {item.isBestChoice && (
        <View style={styles.bestChoiceTag}>
          <Star size={12} color="#FFFFFF" fill="#FFFFFF" />
          <Text style={styles.bestChoiceText}>Best Choice</Text>
        </View>
      )}

      <View style={styles.cardHeader}>
        <View style={styles.logoContainer}>
          <Image source={{ uri: item.logo }} style={styles.pharmacyLogo} />
        </View>
        <View style={styles.nameContainer}>
          <Text style={styles.pharmacyName}>{item.name}</Text>
          <View style={styles.ratingBox}>
            <Star size={14} color="#F59E0B" fill="#F59E0B" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <MapPin size={16} color="#64748B" />
          <Text style={styles.statText}>{item.distance}</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <CircleDollarSign size={16} color="#64748B" />
          <Text style={styles.statText}>{item.deliveryFee}</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Clock size={16} color="#64748B" />
          <Text style={styles.statText}>{item.deliveryTime}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.selectButton}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('OrderDetails')}
      >
        <Text style={styles.selectButtonText}>Select</Text>
      </TouchableOpacity>

    </View>
  );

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
        <Text style={styles.headerTitle}>Nearby Pharmacies</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerRightButton}>
            <Search size={22} color="#4B5563" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Filter Row */}
      <View style={styles.filterSection}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScroll}
        >
          <View style={styles.filterIconContainer}>
            <Filter size={18} color={Colors.primary} />
          </View>
          {['Distance', 'Delivery Fee', 'Rating', 'Open Now'].map(filter => (
            <FilterPill
              key={filter}
              label={filter}
              active={activeFilter === filter}
              onPress={() => setActiveFilter(filter)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Main List */}
      <FlatList
        data={(loading ? [1, 2, 3, 4] : PHARMACIES) as any[]}

        keyExtractor={(item) => (loading ? item.toString() : (item as any).id)}
        renderItem={loading ? () => <SkeletonCard /> : renderPharmacyCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          !loading ? (
            <View style={styles.resultSummary}>
              <Text style={styles.summaryText}>
                We found <Text style={styles.summaryHighlight}>{PHARMACIES.length} pharmacies</Text> near you.
              </Text>
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

export default NearbyPharmaciesScreen;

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
  filterSection: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  filterScroll: {
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  filterIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  filterPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  filterLabelActive: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: 16,
    paddingBottom: 40,
  },
  resultSummary: {
    marginBottom: 16,
  },
  summaryText: {
    fontSize: 14,
    color: '#64748B',
  },
  summaryHighlight: {
    fontWeight: '700',
    color: '#1E293B',
  },
  pharmacyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    position: 'relative',
    overflow: 'hidden',
  },
  bestChoiceTag: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Colors.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderBottomLeftRadius: 16,
  },
  bestChoiceText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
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
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  nameContainer: {
    flex: 1,
    marginLeft: 12,
  },
  pharmacyName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
    marginLeft: 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 13,
    color: '#4B5563',
    fontWeight: '600',
    marginLeft: 6,
  },
  statDivider: {
    width: 1,
    height: 12,
    backgroundColor: '#E2E8F0',
  },
  selectButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  selectButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  // Skeleton styles
  skeletonLogo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  skeletonTitle: {
    width: '60%',
    height: 14,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
    marginBottom: 8,
  },
  skeletonSubtitle: {
    width: '30%',
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
  },
  skeletonStatsRow: {
    height: 40,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
  },
  skeletonStat: {
    width: 60,
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 4,
  },
});

