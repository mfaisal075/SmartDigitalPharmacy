import React from 'react';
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
  Users,
  Store,
  ShoppingBag,
  Truck,
  TrendingUp,
  TrendingDown,
  ChevronRight,
  Plus,
  CircleCheck,
  Zap,
  Activity,
} from 'lucide-react-native';
import Svg, { Path, Rect, LinearGradient, Stop, Defs } from 'react-native-svg';
import AppHeader from '../../components/AppHeader';
import { Colors } from '../../theme/Colors';

const { width } = Dimensions.get('window');

const MetricCard = ({ title, value, trend, icon: Icon, color }: any) => {
  const isPositive = trend.startsWith('+');
  return (
    <View style={styles.metricCard}>
      <View style={styles.metricHeader}>
        <View style={[styles.iconBox, { backgroundColor: color + '15' }]}>
          <Icon size={24} color={color} />
        </View>
        <View style={[styles.trendBadge, { backgroundColor: isPositive ? '#ECFDF5' : '#FEF2F2' }]}>
          {isPositive ? <TrendingUp size={12} color={Colors.success} /> : <TrendingDown size={12} color={Colors.error} />}
          <Text style={[styles.trendText, { color: isPositive ? Colors.success : Colors.error }]}>{trend}</Text>
        </View>
      </View>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricTitle}>{title}</Text>
    </View>
  );
};

// Custom Area Chart using SVG
const OrderTrendChart = () => {
  const data = [10, 25, 18, 40, 32, 55, 48];
  const maxVal = Math.max(...data);
  const chartHeight = 120;
  const chartWidth = width - 80;
  
  // Calculate points
  const points = data.map((val, i) => {
    const x = (i * chartWidth) / (data.length - 1);
    const y = chartHeight - (val * chartHeight) / maxVal;
    return `${x},${y}`;
  }).join(' ');

  const pathData = `M 0,${chartHeight} L ${points} L ${chartWidth},${chartHeight} Z`;
  const lineData = `M ${points}`;

  return (
    <View style={styles.chartContainer}>
      <View style={styles.chartHeader}>
        <Text style={styles.chartTitle}>Order Trends</Text>
        <Text style={styles.chartSubtitle}>Last 7 Days</Text>
      </View>
      <View style={styles.svgWrapper}>
        <Svg height={chartHeight} width={chartWidth}>
          <Defs>
            <LinearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={Colors.primary} stopOpacity="0.3" />
              <Stop offset="1" stopColor={Colors.primary} stopOpacity="0.01" />
            </LinearGradient>
          </Defs>
          <Path d={pathData} fill="url(#grad)" />
          <Path d={lineData} fill="none" stroke={Colors.primary} strokeWidth="3" />
          {/* Points */}
          {data.map((val, i) => (
            <React.Fragment key={i}>
              <Rect 
                x={(i * chartWidth) / (data.length - 1) - 4} 
                y={chartHeight - (val * chartHeight) / maxVal - 4} 
                width="8" 
                height="8" 
                rx="4" 
                fill="#FFF" 
                stroke={Colors.primary} 
                strokeWidth="2" 
              />
            </React.Fragment>
          ))}
        </Svg>
      </View>
      <View style={styles.chartXLabels}>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
          <Text key={day} style={styles.xLabelText}>{day}</Text>
        ))}
      </View>
    </View>
  );
};

const ActivityItem = ({ title, subtitle, time, icon: Icon, color }: any) => (
  <View style={styles.activityItem}>
    <View style={[styles.activityIconBox, { backgroundColor: color + '15' }]}>
      <Icon size={18} color={color} />
    </View>
    <View style={styles.activityInfo}>
      <Text style={styles.activityTitle}>{title}</Text>
      <Text style={styles.activitySubtitle}>{subtitle}</Text>
    </View>
    <Text style={styles.activityTime}>{time}</Text>
  </View>
);

const AdminDashboardScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <AppHeader title="Admin Dashboard" showDrawer />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollPadding}>
        <View style={styles.metricsGrid}>
          <MetricCard title="Total Users" value="3,248" trend="+5.1%" icon={Users} color="#3B82F6" />
          <MetricCard title="Pharmacies" value="128" trend="+2.4%" icon={Store} color="#8B5CF6" />
          <MetricCard title="Total Orders" value="8,421" trend="+12.5%" icon={ShoppingBag} color="#10B981" />
          <MetricCard title="Active Jobs" value="42" trend="+8.9%" icon={Truck} color="#F59E0B" />
        </View>

        <OrderTrendChart />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.activityCard}>
          <ActivityItem 
            title="New User Registration" 
            subtitle="Sarah Johnson joined as Patient" 
            time="2 mins ago" 
            icon={Plus} 
            color="#3B82F6" 
          />
          <View style={styles.divider} />
          <ActivityItem 
            title="Order Delivered" 
            subtitle="Order #7842 successfully delivered" 
            time="12 mins ago" 
            icon={CircleCheck} 
            color="#10B981" 
          />
          <View style={styles.divider} />
          <ActivityItem 
            title="Pharmacy Joined" 
            subtitle="'MediCare Plus' registered for approval" 
            time="25 mins ago" 
            icon={Zap} 
            color="#8B5CF6" 
          />
          <View style={styles.divider} />
          <ActivityItem 
            title="System Alert" 
            subtitle="Backup sync completed successfully" 
            time="40 mins ago" 
            icon={Activity} 
            color="#64748B" 
          />
        </View>

        <View style={styles.statusSection}>
          <Text style={styles.sectionTitle}>System Status</Text>
          <View style={styles.statusRow}>
            <View style={styles.statusIndicator}>
              <View style={[styles.statusDot, { backgroundColor: Colors.success }]} />
              <Text style={styles.statusLabel}>Server Online</Text>
            </View>
            <View style={styles.statusIndicator}>
              <View style={[styles.statusDot, { backgroundColor: Colors.success }]} />
              <Text style={styles.statusLabel}>DB Connected</Text>
            </View>
            <View style={styles.statusIndicator}>
              <View style={[styles.statusDot, { backgroundColor: Colors.warning }]} />
              <Text style={styles.statusLabel}>Cache Warming</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default AdminDashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollPadding: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  metricCard: {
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
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trendBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 8,
  },
  trendText: {
    fontSize: 10,
    fontWeight: '800',
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 2,
  },
  metricTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#94A3B8',
  },
  chartContainer: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  chartHeader: {
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E293B',
  },
  chartSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '600',
    marginTop: 2,
  },
  svgWrapper: {
    height: 120,
    alignItems: 'center',
  },
  chartXLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingHorizontal: 4,
  },
  xLabelText: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1E293B',
  },
  viewAllText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '700',
  },
  activityCard: {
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
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  activityIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
  },
  activitySubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  activityTime: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#F8FAFC',
    marginLeft: 48,
  },
  statusSection: {
    marginBottom: 10,
  },
  statusRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 15,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
});
