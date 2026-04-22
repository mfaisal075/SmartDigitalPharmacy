import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  ChevronDown,
  TrendingUp,
  ShoppingBag,
  DollarSign,
  CheckCircle2,
  Clock,
  Calendar,
} from 'lucide-react-native';
import Svg, { Path, Rect, G, Text as SvgText, LinearGradient, Stop, Defs } from 'react-native-svg';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const REPORT_PERIODS = ['This Week', 'This Month', 'This Year'];

const SUMMARY_STATS = [
  { label: 'Total Orders', value: '1,280', icon: ShoppingBag, color: '#2A7FFF', bg: '#F0F7FF' },
  { label: 'Total Revenue', value: 'PKR 45,200', icon: DollarSign, color: '#00A896', bg: '#F0FDF4' },
  { label: 'Completed', value: '1,165', icon: CheckCircle2, color: '#10B981', bg: '#ECFDF5' },
  { label: 'Pending', value: '115', icon: Clock, color: '#F59E0B', bg: '#FFFBEB' },
];

const TOP_MEDICINES = [
  { id: '1', name: 'Amoxicillin 500mg', sold: '420 units' },
  { id: '2', name: 'Panadol Extra', sold: '385 units' },
  { id: '3', name: 'Vitamin C 1000mg', sold: '290 units' },
  { id: '4', name: 'Omeprazole 20mg', sold: '210 units' },
];

// Mock data for charts
const LINE_DATA = [20, 45, 28, 65, 42, 85, 58]; // Orders per day
const BAR_DATA = [400, 850, 520, 1100, 750, 1400, 980]; // Revenue per day
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const PharmacyReportsScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [period, setPeriod] = useState('This Week');

  // Chart helper: Line Chart
  const renderLineChart = () => {
    const chartHeight = 150;
    const chartWidth = width - 64;
    const maxVal = Math.max(...LINE_DATA);
    const stepX = chartWidth / (LINE_DATA.length - 1);
    
    let pathData = '';
    LINE_DATA.forEach((val, i) => {
      const x = i * stepX;
      const y = chartHeight - (val / maxVal) * chartHeight;
      pathData += (i === 0 ? 'M' : 'L') + `${x},${y} `;
    });

    const fillPath = pathData + `L ${chartWidth},${chartHeight} L 0,${chartHeight} Z`;

    return (
      <View style={styles.chartContainer}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Orders Overview</Text>
          <View style={styles.growthBadge}>
            <TrendingUp size={12} color="#10B981" />
            <Text style={styles.growthText}>+12.5%</Text>
          </View>
        </View>
        <Svg height={chartHeight + 30} width={chartWidth}>
          <Defs>
            <LinearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor="#2A7FFF" stopOpacity="0.2" />
              <Stop offset="1" stopColor="#2A7FFF" stopOpacity="0" />
            </LinearGradient>
          </Defs>
          <G y={10}>
            <Path d={fillPath} fill="url(#lineFill)" />
            <Path d={pathData} fill="none" stroke="#2A7FFF" strokeWidth="3" />
            {LINE_DATA.map((val, i) => (
              <G key={i}>
                <SvgText
                  x={i * stepX}
                  y={chartHeight + 20}
                  fontSize="10"
                  fill="#94A3B8"
                  textAnchor="middle"
                >
                  {DAYS[i]}
                </SvgText>
              </G>
            ))}
          </G>
        </Svg>
      </View>
    );
  };

  // Chart helper: Bar Chart
  const renderBarChart = () => {
    const chartHeight = 150;
    const chartWidth = width - 64;
    const maxVal = Math.max(...BAR_DATA);
    const barWidth = 24;
    const gap = (chartWidth - (BAR_DATA.length * barWidth)) / (BAR_DATA.length - 1);

    return (
      <View style={styles.chartContainer}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Revenue Trends</Text>
          <Text style={styles.revenueTotal}>PKR 6,800 total</Text>
        </View>
        <Svg height={chartHeight + 30} width={chartWidth}>
          <G y={10}>
            {BAR_DATA.map((val, i) => {
              const h = (val / maxVal) * chartHeight;
              const x = i * (barWidth + gap);
              return (
                <G key={i}>
                  <Rect
                    x={x}
                    y={chartHeight - h}
                    width={barWidth}
                    height={h}
                    fill="#00A896"
                    rx="4"
                  />
                  <SvgText
                    x={x + barWidth / 2}
                    y={chartHeight + 20}
                    fontSize="10"
                    fill="#94A3B8"
                    textAnchor="middle"
                  >
                    {DAYS[i]}
                  </SvgText>
                </G>
              );
            })}
          </G>
        </Svg>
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
        <Text style={styles.headerTitle}>Reports</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Date Filter */}
        <View style={styles.filterContainer}>
          <TouchableOpacity style={styles.datePicker}>
            <Calendar size={18} color="#2A7FFF" style={{ marginRight: 10 }} />
            <Text style={styles.dateText}>{period}</Text>
            <ChevronDown size={18} color="#94A3B8" style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>
        </View>

        {/* Summary Stats */}
        <View style={styles.statsGrid}>
          {SUMMARY_STATS.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.iconContainer, { backgroundColor: stat.bg }]}>
                <stat.icon size={18} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Charts */}
        {renderLineChart()}
        {renderBarChart()}

        {/* Top Medicines */}
        <View style={styles.medicineSection}>
          <Text style={styles.sectionTitle}>Top Medicines</Text>
          <View style={styles.medicineCard}>
            {TOP_MEDICINES.map((med, index) => (
              <View key={med.id} style={[
                styles.medicineItem,
                index !== TOP_MEDICINES.length - 1 && styles.borderBottom
              ]}>
                <View style={[styles.rankCircle, { backgroundColor: index === 0 ? '#F0F7FF' : '#F8FAFC' }]}>
                  <Text style={[styles.rankText, { color: index === 0 ? '#2A7FFF' : '#64748B' }]}>{index + 1}</Text>
                </View>
                <Text style={styles.medName}>{med.name}</Text>
                <Text style={styles.medSold}>{med.sold}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default PharmacyReportsScreen;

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
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  filterContainer: {
    marginBottom: 20,
  },
  datePicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  dateText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    width: (width - 44) / 2,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
  },
  chartContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  growthBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  growthText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#10B981',
    marginLeft: 4,
  },
  revenueTotal: {
    fontSize: 13,
    fontWeight: '600',
    color: '#00A896',
  },
  medicineSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  medicineCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 8,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  medicineItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  rankCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankText: {
    fontSize: 12,
    fontWeight: '800',
  },
  medName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  medSold: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
});
