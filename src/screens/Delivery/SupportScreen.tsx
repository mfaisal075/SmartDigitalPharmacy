import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  Phone,
  Mail,
  ChevronUp,
  ChevronDown,
  MessageCircle,
  Truck,
  UserX,
  CreditCard,
  Camera,
  AlertCircle,
  Send,
  ChevronRight,
} from 'lucide-react-native';
import { launchImageLibrary, ImagePickerResponse } from 'react-native-image-picker';
import { Colors } from '../../theme/Colors';
import AppHeader from '../../components/AppHeader';

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={styles.faqItem}>
      <TouchableOpacity
        style={styles.faqHeader}
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.7}
      >
        <Text style={styles.faqQuestion}>{question}</Text>
        {isOpen ? (
          <ChevronUp size={20} color={Colors.textSecondary} />
        ) : (
          <ChevronDown size={20} color={Colors.textSecondary} />
        )}
      </TouchableOpacity>
      {isOpen && (
        <View style={styles.faqContent}>
          <Text style={styles.faqAnswer}>{answer}</Text>
        </View>
      )}
    </View>
  );
};

const SupportScreen = ({ navigation }: any) => {
  const [issueMessage, setIssueMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageUpload = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 0.8,
      },
      (response: ImagePickerResponse) => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Error', response.errorMessage || 'Failed to pick image');
          return;
        }
        if (response.assets && response.assets.length > 0) {
          setSelectedImage(response.assets[0].uri || null);
        }
      }
    );
  };

  const handleSubmitIssue = () => {
    if (!issueMessage.trim()) {
      Alert.alert('Error', 'Please describe your issue first.');
      return;
    }
    Alert.alert('Success', 'Your issue has been reported. Our support team will get back to you soon.');
    setIssueMessage('');
    setSelectedImage(null);
  };

  const quickHelpOptions = [
    { title: 'Delivery issue', icon: Truck, color: '#3B82F6' },
    { title: 'Customer not available', icon: UserX, color: '#F59E0B' },
    { title: 'Payment issue', icon: CreditCard, color: '#10B981' },
  ];

  const faqs = [
    {
      question: 'What if customer is not available?',
      answer: 'Try calling the customer twice. If no response, wait for 5 minutes at the location. If still unavailable, mark as "Customer Unreachable" in the app and the support team will guide you.',
    },
    {
      question: 'How to mark delivery complete?',
      answer: 'Once you hand over the medicine to the customer, scan the QR code on the package or enter the OTP provided by the customer to mark the delivery as complete.',
    },
    {
      question: 'What to do in case of delay?',
      answer: 'If you are stuck in traffic or have vehicle issues, use the "Report Delay" button in the active delivery screen to notify both the pharmacy and the customer.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      <AppHeader
        title="Support"
        showDrawer
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Quick Help Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Help</Text>
            <View style={styles.quickHelpContainer}>
              {quickHelpOptions.map((item, index) => (
                <TouchableOpacity key={index} style={styles.quickHelpCard} activeOpacity={0.8}>
                  <View style={[styles.iconCircle, { backgroundColor: item.color + '15' }]}>
                    <item.icon size={22} color={item.color} />
                  </View>
                  <Text style={styles.quickHelpText}>{item.title}</Text>
                  <ChevronRight size={18} color="#94A3B8" />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* FAQ Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
            <View style={styles.faqContainer}>
              {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </View>
          </View>

          {/* Contact Support Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Contact Support</Text>
            <View style={styles.contactRow}>
              {[
                { title: 'Call', icon: Phone, color: Colors.primary },
                { title: 'Message', icon: MessageCircle, color: Colors.secondary },
                { title: 'Email', icon: Mail, color: '#64748B' },
              ].map((item, index) => (
                <TouchableOpacity key={index} style={styles.contactCard} activeOpacity={0.7}>
                  <View style={[styles.contactIconBox, { backgroundColor: item.color + '10' }]}>
                    <item.icon size={24} color={item.color} />
                  </View>
                  <Text style={styles.contactText}>{item.title}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Report Issue Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Report an Issue</Text>
            <View style={styles.reportCard}>
              <TextInput
                style={styles.issueInput}
                placeholder="Describe your issue in detail..."
                placeholderTextColor="#94A3B8"
                multiline
                numberOfLines={4}
                value={issueMessage}
                onChangeText={setIssueMessage}
                textAlignVertical="top"
              />
              
              <View style={styles.reportActions}>
                <TouchableOpacity
                  style={styles.uploadButton}
                  onPress={handleImageUpload}
                  activeOpacity={0.7}
                >
                  <Camera size={20} color={Colors.primary} />
                  <Text style={styles.uploadText}>
                    {selectedImage ? 'Change Photo' : 'Add Photo / Proof'}
                  </Text>
                </TouchableOpacity>

                {selectedImage && (
                  <View style={styles.imagePreviewContainer}>
                    <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
                    <TouchableOpacity 
                      style={styles.removeImage}
                      onPress={() => setSelectedImage(null)}
                    >
                      <AlertCircle size={16} color="#FFF" fill={Colors.error} />
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSubmitIssue}
                activeOpacity={0.8}
              >
                <Text style={styles.submitButtonText}>Submit Issue</Text>
                <Send size={18} color="#FFF" />
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SupportScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  quickHelpContainer: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  quickHelpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  quickHelpText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
  faqContainer: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    flex: 1,
    marginRight: 10,
  },
  faqContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 20,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contactCard: {
    backgroundColor: '#FFF',
    width: '31%',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  contactIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  reportCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  issueInput: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: Colors.textPrimary,
    minHeight: 100,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: 16,
  },
  reportActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F7FF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 8,
  },
  uploadText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  imagePreviewContainer: {
    position: 'relative',
  },
  imagePreview: {
    width: 50,
    height: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  removeImage: {
    position: 'absolute',
    top: -8,
    right: -8,
    zIndex: 1,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 10,
  },
  submitButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
