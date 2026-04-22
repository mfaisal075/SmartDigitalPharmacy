import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Dimensions,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  Bell,
  Package,
  Truck,
  BellRing,
  CheckCircle2,
  Inbox,
  Clock,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width } = Dimensions.get('window');

// Mock Data
const INITIAL_NOTIFICATIONS = [
  {
    id: '1',
    type: 'order',
    title: 'Order Accepted',
    description: 'Your order #SDP-9042 has been accepted by Al-Shifa Pharmacy.',
    time: '2 mins ago',
    unread: true,
    route: 'OrderDetails',
  },
  {
    id: '2',
    type: 'delivery',
    title: 'Out for Delivery',
    description: 'Rider Ahmed Khan is on his way with your medicines.',
    time: '12 mins ago',
    unread: true,
    route: 'TrackOrder',
  },
  {
    id: '3',
    type: 'order',
    title: 'Order Delivered',
    description: 'Your previous order from CarePlus Medical was successfully delivered.',
    time: '3 hours ago',
    unread: false,
    route: 'OrderDetails',
  },
  {
    id: '4',
    type: 'system',
    title: 'Wallet Credit',
    description: 'PKR 50 has been credited to your health wallet as a referral bonus.',
    time: '1 day ago',
    unread: false,
    route: 'HomeScreen',
  },
  {
    id: '5',
    type: 'delivery',
    title: 'Rider Assigned',
    description: 'A professional rider is assigned to your upcoming delivery.',
    time: '1 day ago',
    unread: false,
    route: 'TrackOrder',
  },
  {
    id: '6',
    type: 'system',
    title: 'Profile Updated',
    description: 'Your delivery address was successfully updated.',
    time: '2 days ago',
    unread: false,
    route: 'Profile',
  },
];

const NotificationsScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const markAsRead = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setNotifications(prev =>
      prev.map(item => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  const markAllAsRead = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setNotifications(prev => prev.map(item => ({ ...item, unread: false })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <Package size={22} color={Colors.primary} />;
      case 'delivery':
        return <Truck size={22} color={Colors.secondary} />;
      case 'system':
        return <BellRing size={22} color="#F59E0B" />;
      default:
        return <Bell size={22} color="#64748B" />;
    }
  };

  const renderItem = ({ item }: { item: typeof INITIAL_NOTIFICATIONS[0] }) => {
    return (
      <TouchableOpacity
        style={[styles.notificationCard, item.unread && styles.unreadCard]}
        activeOpacity={0.7}
        onPress={() => {
          markAsRead(item.id);
          if (item.route) navigation.navigate(item.route);
        }}
      >
        <View style={styles.iconContainer}>
          {getIcon(item.type)}
          {item.unread && <View style={styles.unreadDot} />}
        </View>
        <View style={styles.contentContainer}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, item.unread && styles.unreadTitle]}>
              {item.title}
            </Text>
            <Text style={styles.timeText}>{item.time}</Text>
          </View>
          <Text style={styles.description} numberOfLines={2}>
            {item.description}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const EmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconBox}>
        <Inbox size={60} color="#E2E8F0" strokeWidth={1.5} />
      </View>
      <Text style={styles.emptyTitle}>All caught up!</Text>
      <Text style={styles.emptySubtitle}>
        You don't have any new notifications at the moment.
      </Text>
    </View>
  );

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
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity style={styles.markAllButton} onPress={markAllAsRead}>
          <CheckCircle2 size={18} color={Colors.primary} style={{ marginRight: 4 }} />
          <Text style={styles.markAllText}>Mark all</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyState />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
};

export default NotificationsScreen;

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
  headerButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    flex: 1,
    marginLeft: 12,
  },
  markAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    backgroundColor: '#F0F7FF',
    borderRadius: 12,
  },
  markAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  listContent: {
    paddingBottom: 40,
  },
  notificationCard: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  unreadCard: {
    backgroundColor: '#F0F9FF', // Premium light blue highlight
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#EF4444',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  contentContainer: {
    flex: 1,
    marginLeft: 14,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4B5563',
    flex: 1,
    marginRight: 8,
  },
  unreadTitle: {
    color: '#1E293B',
    fontWeight: '700',
  },
  timeText: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '500',
  },
  description: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 18,
  },
  separator: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  emptyContainer: {
    marginTop: 100,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIconBox: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.04,
    shadowRadius: 15,
    elevation: 4,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1E293B',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
  },
});
