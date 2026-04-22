import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
} from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Menu,
  ArrowLeft,
  Bell,
  CircleUser,
} from 'lucide-react-native';
import { Colors } from '../theme/Colors';

interface AppHeaderProps {
  title?: string;
  showLogo?: boolean;
  showDrawer?: boolean;
  showBack?: boolean;
  onBackPress?: () => void;
  showNotification?: boolean;
  onNotificationPress?: () => void;
  showAvatar?: boolean;
  onAvatarPress?: () => void;
  rightElement?: React.ReactNode;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showLogo = false,
  showDrawer = false,
  showBack = false,
  onBackPress,
  showNotification = true,
  onNotificationPress,
  showAvatar = true,
  onAvatarPress,
  rightElement,
}) => {
  const navigation = useNavigation<NavigationProp<any> & DrawerNavigationProp<any>>();
  const insets = useSafeAreaInsets();

  const handleLeftPress = () => {
    if (showBack) {
      if (onBackPress) {
        onBackPress();
      } else {
        navigation.goBack();
      }
    } else if (showDrawer) {
      navigation.openDrawer();
    }
  };

  const handleAvatarPress = () => {
    if (onAvatarPress) {
      onAvatarPress();
    } else {
      navigation.navigate('Profile');
    }
  };

  return (
    <View style={[styles.container, { height: (Platform.OS === 'ios' ? 60 : 70) + insets.top, paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* Left / Logo Slot */}
      <View style={styles.headerLeft}>
        {(showDrawer || showBack) && (
          <TouchableOpacity
            onPress={handleLeftPress}
            style={styles.menuButton}
            activeOpacity={0.7}
          >
            {showBack ? (
              <ArrowLeft size={24} color="#1E293B" />
            ) : (
              <Menu size={24} color="#1E293B" />
            )}
          </TouchableOpacity>
        )}

        {showLogo && (
          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/logo.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
            <Text style={styles.logoText} numberOfLines={1}>
              Smart Pharmacy
            </Text>
          </View>
        )}

        {!showLogo && title && (
          <View style={styles.titleContainer}>
            <Text style={styles.titleText}>{title}</Text>
          </View>
        )}
      </View>

      {/* Right Slot */}
      <View style={styles.rightSlot}>
        {rightElement ? (
          rightElement
        ) : (
          <View style={styles.rightActions}>
            {showNotification && (
              <TouchableOpacity
                onPress={onNotificationPress}
                style={styles.bellButton}
                activeOpacity={0.7}
              >
                <Bell size={22} color="#4B5563" />
                <View style={styles.notificationDot} />
              </TouchableOpacity>
            )}

            {showAvatar && (
              <TouchableOpacity
                onPress={handleAvatarPress}
                style={styles.avatarContainer}
                activeOpacity={0.8}
              >
                <CircleUser size={42} color={Colors.primary} strokeWidth={1.5} />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuButton: {
    padding: 8,
    marginLeft: -8,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  logoImage: {
    width: 28,
    height: 28,
  },
  logoText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.primary,
    marginLeft: 6,
    letterSpacing: -0.5,
  },
  titleContainer: {
    marginLeft: 12,
  },
  titleText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },
  rightSlot: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bellButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    backgroundColor: '#FFF',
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
    borderColor: '#FFF',
  },
  avatarContainer: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    backgroundColor: '#FFF',
    borderRadius: 21,
  },
});
