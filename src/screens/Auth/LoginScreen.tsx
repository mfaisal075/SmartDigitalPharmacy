import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  Animated,
  StatusBar,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { Colors } from '../../theme/Colors';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 6,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const getInputStyle = (isFocused: boolean) => ({
    borderColor: isFocused
      ? 'rgba(42, 127, 255, 0.9)'
      : 'rgba(31, 41, 55, 0.15)',
    backgroundColor: isFocused ? '#FFFFFF' : 'rgba(255, 255, 255, 0.6)',
    borderWidth: 1.5,
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={require('../../assets/login_bg.jpg')}
        style={styles.backgroundImage}
        resizeMode="cover"
        blurRadius={2}
      >
        <View style={styles.overlay}>
          <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={{ flex: 1 }}
            >
              <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {/* Top Branding Section */}
                <Animated.View
                  style={[
                    styles.header,
                    {
                      opacity: fadeAnim,
                      transform: [{ translateY: slideAnim }],
                    },
                  ]}
                >
                  <View style={styles.logoWrapper}>
                    <Image
                      source={require('../../assets/logo.png')}
                      style={styles.logo}
                      resizeMode="contain"
                    />
                  </View>
                  <Text style={styles.title}>
                    <Text style={styles.titleAccent}>Smart Digital</Text>{' '}
                    Pharmacy
                  </Text>
                </Animated.View>

                {/* Glass Form Card */}
                <Animated.View
                  style={[
                    styles.card,
                    {
                      opacity: fadeAnim,
                      transform: [
                        { translateY: Animated.multiply(slideAnim, 1.2) },
                      ],
                    },
                  ]}
                >
                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Email Address</Text>
                    <View
                      style={[
                        styles.inputWrapper,
                        getInputStyle(isEmailFocused),
                      ]}
                    >
                      <Mail
                        size={18}
                        color={
                          isEmailFocused
                            ? Colors.primary
                            : 'rgba(31, 41, 55, 0.6)'
                        }
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.input}
                        placeholder="name@example.com"
                        placeholderTextColor="rgba(31, 41, 55, 0.6)"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        onFocus={() => setIsEmailFocused(true)}
                        onBlur={() => setIsEmailFocused(false)}
                      />
                    </View>
                  </View>

                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Password</Text>
                    <View
                      style={[
                        styles.inputWrapper,
                        getInputStyle(isPasswordFocused),
                      ]}
                    >
                      <Lock
                        size={18}
                        color={
                          isPasswordFocused
                            ? Colors.primary
                            : 'rgba(31, 41, 55, 0.6)'
                        }
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.input}
                        placeholder="••••••••"
                        placeholderTextColor="rgba(31, 41, 55, 0.6)"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                        onFocus={() => setIsPasswordFocused(true)}
                        onBlur={() => setIsPasswordFocused(false)}
                      />
                      <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                      >
                        {showPassword ? (
                          <EyeOff size={20} color="rgba(31, 41, 55, 0.6)" />
                        ) : (
                          <Eye size={20} color="rgba(31, 41, 55, 0.6)" />
                        )}
                      </TouchableOpacity>
                    </View>
                  </View>

                  <TouchableOpacity style={styles.forgotPassword}>
                    <Text style={styles.forgotPasswordText}>
                      Forgot Password?
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.loginButton}
                    activeOpacity={0.8}
                    onPress={() => {
                      if (email === 'patient@gmail.com') {
                        navigation.navigate('PatientNavigator');
                      } else if (email === 'delivery@gmail.com') {
                        navigation.navigate('DeliveryNavigator');
                      } else if (email === 'admin@gmail.com') {
                        navigation.navigate('AdminNavigator');
                      } else if (email === 'pharmacy@gmail.com') {
                        navigation.navigate('PharmacyNavigator');
                      }
                    }}
                  >
                    <Text style={styles.loginButtonText}>Sign In</Text>
                  </TouchableOpacity>

                  {/* Integrated Signup Prompt */}
                  <View style={styles.signupPrompt}>
                    <Text style={styles.noAccountText}>
                      Don't have an account?{' '}
                    </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('CreateUserScreen')}>
                      <Text style={styles.signupLink}>Create Account</Text>
                    </TouchableOpacity>
                  </View>
                </Animated.View>

                {/* Footer Section - Legal Only */}
                <Animated.View style={[styles.footer, { opacity: fadeAnim }]}>
                  <View style={styles.legalLinks}>
                    <TouchableOpacity>
                      <Text style={styles.legalLink}>Privacy</Text>
                    </TouchableOpacity>
                    <View style={styles.dot} />
                    <TouchableOpacity>
                      <Text style={styles.legalLink}>Terms</Text>
                    </TouchableOpacity>
                  </View>
                </Animated.View>
              </ScrollView>
            </KeyboardAvoidingView>
          </SafeAreaView>
        </View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundImage: {
    width: width,
    height: height,
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Darker 'blackish' overlay
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 60,
    flexGrow: 1,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoWrapper: {
    width: 100,
    height: 100,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  logo: {
    width: 60,
    height: 60,
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: '#FFFFFF', // Pop against dark background
    letterSpacing: -0.8,
    textShadowColor: 'rgba(42, 127, 255, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  titleAccent: {
    color: Colors.border,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)', // Max opacity for field visibility
    borderRadius: 32,
    padding: 28,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.45)', // Highlights the glass edge
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.12,
    shadowRadius: 30,
    elevation: 10,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
    color: '#000000',
    marginBottom: 8,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
    opacity: 0.7,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 50,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#000000',
    fontWeight: '600',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 18,
  },
  forgotPasswordText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
  },
  loginButton: {
    backgroundColor: Colors.primary,
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 8,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },
  footer: {
    marginTop: 26,
    alignItems: 'center',
  },
  signupPrompt: {
    flexDirection: 'row',
    marginTop: 26,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.05)',
    paddingTop: 24,
  },
  noAccountText: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '600',
  },
  signupLink: {
    fontSize: 14,
    fontWeight: '800',
    color: Colors.primary,
  },
  legalLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    opacity: 0.8,
  },
  legalLink: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '600',
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#1F2937',
    marginHorizontal: 8,
    opacity: 0.4,
  },
});

export default LoginScreen;
