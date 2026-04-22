import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {
  Calendar,
  ChevronDown,
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  DollarSign,
  Users,
  Truck,
  Star,
  Store,
} from 'lucide-react-native';
import Svg, { Path, Rect, Circle, Defs, LinearGradient, Stop, G } from 'react-native-svg';
import AppHeader from '../../components/AppHeader';
import { Colors } from '../../theme/Colors';

const { width } = Dimensions.get('window');

const SummaryCard = ({ title, value, trend, icon: Icon, color }: any) => {
  const isPositive = trend.startsWith('+');
  return (
    <View style={styles.summaryCard}>
      <View style={[styles.iconBox, { backgroundColor: color + '15' }]}>
        <Icon size={22} color={color} />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardLabel}>{title}</Text>
        <Text style={styles.cardValue}>{value}</Text>
      </View>
      <View style={[styles.trendBox, { backgroundColor: isPositive ? '#ECFDF5' : '#FEF2F2' }]}>
        <Text style={[styles.trendText, { color: isPositive ? Colors.success : Colors.error }]}>{trend}</Text>
      </View>
    </View>
  );
};

const CustomLineChart = () => {
  const data = [12, 19, 15, 25, 22, 30, 24];
  const chartHeight = 100;
  const chartWidth = width - 40;
  const maxVal = Math.max(...data);
  
  const points = data.map((val, i) => {
    const x = (i * chartWidth) / (data.length - 1);
    const y = chartHeight - (val / maxVal) * chartHeight;
    return `${x},${y}`;
  }).join(' ');

  const pathData = `M${points}`;
  const areaData = `${pathData} L${chartWidth},${chartHeight} L0,${chartHeight} Z`;

  return (
    <View style={styles.chartWrapper}>
      <View style={styles.chartHeader}>
        <Text style={styles.chartTitle}>Orders over time</Text>
      </View>
      <Svg height={chartHeight} width={chartWidth}>
        <Defs>
          <LinearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={Colors.primary} stopOpacity="0.2" />
            <Stop offset="1" stopColor={Colors.primary} stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Path d={areaData} fill="url(#lineGrad)" />
        <Path d={pathData} fill="none" stroke={Colors.primary} strokeWidth="3" />
      </Svg>
      <View style={styles.xAxis}>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
          <Text key={day} style={styles.axisLabel}>{day}</Text>
        ))}
      </View>
    </View>
  );
};

const CustomBarChart = () => {
  const data = [45, 60, 40, 80, 50, 70];
  const chartHeight = 120;
  const chartWidth = width - 40;
  const barWidth = 30;
  const gap = (chartWidth - barWidth * data.length) / (data.length - 1);

  return (
    <View style={styles.chartWrapper}>
      <View style={styles.chartHeader}>
        <Text style={styles.chartTitle}>Revenue trends (PKR)</Text>
      </View>
      <Svg height={chartHeight} width={chartWidth}>
        {data.map((val, i) => (
          <Rect
            key={i}
            x={i * (barWidth + gap)}
            y={chartHeight - val}
            width={barWidth}
            height={val}
            rx={6}
            fill={Colors.secondary}
          />
        ))}
      </Svg>
      <View style={styles.xAxis}>
        {['W1', 'W2', 'W3', 'W4', 'W5', 'W6'].map(w => (
          <Text key={w} style={styles.axisLabel}>{w}</Text>
        ))}
      </View>
    </View>
  );
};

const DonutChart = () => {
  const size = 100;
  const strokeWidth = 15;
  const center = size / 2;
  const radius = center - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  
  const sections = [
    { percent: 65, color: Colors.success, label: 'Delivered' },
    { percent: 20, color: Colors.warning, label: 'Ongoing' },
    { percent: 15, color: Colors.error, label: 'Cancelled' },
  ];

  let offset = 0;

  return (
    <View style={styles.donutCard}>
      <View style={styles.donutHeader}>
        <Text style={styles.chartTitle}>Orders by Status</Text>
      </View>
      <View style={styles.donutRow}>
        <View style={styles.svgDonutWrapper}>
          <Svg height={size} width={size}>
            <G rotation="-90" origin={`${center}, ${center}`}>
              {sections.map((section, i) => {
                const strokeDashoffset = circumference - (circumference * section.percent) / 100;
                const result = (
                  <Circle
                    key={i}
                    cx={center}
                    cy={center}
                    r={radius}
                    stroke={section.color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    fill="transparent"
                    rotation={(offset / 100) * 360}
                    origin={`${center}, ${center}`}
                  />
                );
                offset += section.percent;
                return result;
              })}
            </G>
          </Svg>
          <View style={styles.centerLabel}>
            <Text style={styles.centerValue}>1.4k</Text>
          </View>
        </View>
        <View style={styles.legend}>
          {sections.map(s => (
            <View key={s.label} style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: s.color }]} />
              <Text style={styles.legendText}>{s.label}</Text>
              <Text style={styles.legendPercent}>{s.percent}%</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const PerformerItem = ({ name, score, isPharmacy }: any) => (
  <View style={styles.performerItem}>
    <View style={[styles.performerIconBox, { backgroundColor: isPharmacy ? '#EBF5FF' : '#F0FDF4' }]}>
      {isPharmacy ? <Store size={18} color={Colors.primary} /> : <Truck size={18} color={Colors.secondary} />}
    </View>
    <View style={styles.performerInfo}>
      <Text style={styles.performerName}>{name}</Text>
      <View style={styles.ratingRow}>
        <Star size={12} color="#F59E0B" fill="#F59E0B" />
        <Text style={styles.ratingText}>{score}</Text>
      </View>
    </View>
    <ChevronDown size={18} color="#94A3B8" style={{ transform: [{ rotate: '-90deg' }] }} />
  </View>
);

const AdminReportsScreen = () => {
  const [dateFilter, setDateFilter] = useState('This Month');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <AppHeader title="Reports" showDrawer />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.filterSection}>
          <TouchableOpacity style={styles.dateSelector}>
            <Calendar size={18} color={Colors.primary} />
            <Text style={styles.dateText}>{dateFilter}</Text>
            <ChevronDown size={18} color="#64748B" />
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          <SummaryCard title="Total Orders" value="1,482" trend="+8.5%" icon={ShoppingBag} color="#3B82F6" />
          <SummaryCard title="Revenue" value="PKR 45.2k" trend="+12.1%" icon={DollarSign} color="#10B981" />
          <SummaryCard title="Active Users" value="934" trend="+5.2%" icon={Users} color="#8B5CF6" />
          <SummaryCard title="Deliveries" value="1,391" trend="+9.7%" icon={Truck} color="#F59E0B" />
        </View>

        <CustomLineChart />
        <CustomBarChart />
        <DonutChart />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Performers</Text>
        </View>

        <View style={styles.performerCard}>
          <Text style={styles.cardHeaderSmall}>Top Pharmacies</Text>
          <PerformerItem name="BlueCross Pharmacy" score="4.9 (124 reviews)" isPharmacy />
          <View style={styles.divider} />
          <PerformerItem name="HealthMart" score="4.8 (89 reviews)" isPharmacy />
          
          <Text style={[styles.cardHeaderSmall, { marginTop: 20 }]}>Top Delivery Agents</Text>
          <PerformerItem name="John Carter" score="5.0 (240 jobs)" isPharmacy={false} />
          <View style={styles.divider} />
          <PerformerItem name="Ali Raza" score="4.9 (185 jobs)" isPharmacy={false} />
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminReportsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  filterSection: {
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  dateText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  summaryCard: {
    width: (width - 52) / 2,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardContent: {
    marginBottom: 8,
  },
  cardLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 2,
  },
  cardValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  trendBox: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  trendText: {
    fontSize: 10,
    fontWeight: '800',
  },
  chartWrapper: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  chartHeader: {
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1E293B',
  },
  xAxis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  axisLabel: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '700',
  },
  donutCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  donutHeader: {
    marginBottom: 16,
  },
  donutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  svgDonutWrapper: {
    position: 'relative',
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerLabel: {
    position: 'absolute',
    alignItems: 'center',
  },
  centerValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1E293B',
  },
  legend: {
    flex: 1,
    gap: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  legendText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
    flex: 1,
  },
  legendPercent: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B',
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
  },
  performerCard: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeaderSmall: {
    fontSize: 13,
    fontWeight: '800',
    color: '#94A3B8',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  performerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  performerIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  performerInfo: {
    flex: 1,
  },
  performerName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#F8FAFC',
    marginLeft: 54,
  },
});
