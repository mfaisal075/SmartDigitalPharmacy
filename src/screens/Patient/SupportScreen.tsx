import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
  LayoutAnimation,
  Platform,
  UIManager,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  Truck,
  CreditCard,
  Package,
  Phone,
  Mail,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Send,
  Paperclip,
  HelpCircle,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width } = Dimensions.get('window');

const FAQ_DATA = [
  {
    question: 'How to upload a prescription?',
    answer: 'Navigate to the "Upload Prescription" screen from the menu, tap the camera icon to take a photo or select an image from your gallery, and then tap "Continue" to select a pharmacy.',
  },
  {
    question: 'How long does delivery take?',
    answer: 'Standard delivery usually takes between 20-45 minutes depending on your distance from the selected pharmacy and current traffic conditions.',
  },
  {
    question: 'Can I cancel my order?',
    answer: 'You can cancel your order within 5 minutes of placing it if it haven\'t been accepted by the pharmacy. Go to "My Orders", view details, and tap the "Cancel" button if available.',
  },
  {
    question: 'Are the medicines authentic?',
    answer: 'Yes, we only partner with licensed, reputable pharmacies that follow strict quality control standards. All medicines are authentic and verified.',
  },
];

const SupportScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [issueText, setIssueText] = useState('');

  const toggleAccordion = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const handleSubmitIssue = () => {
    if (!issueText.trim()) {
      Alert.alert('Empty Message', 'Please describe your issue before submitting.');
      return;
    }
    Alert.alert(
      'Issue Reported',
      'Your request has been submitted. Our support team will get back to you shortly.',
      [{ text: 'OK', onPress: () => setIssueText('') }]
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
        <Text style={styles.headerTitle}>Support</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Quick Help Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>QUICK ASSISTANCE</Text>
          <View style={styles.card}>
            <TouchableOpacity style={styles.quickHelpItem} onPress={() => navigation.navigate('MyOrders')}>
              <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                <Truck size={20} color={Colors.primary} />
              </View>
              <Text style={styles.quickHelpText}>Track My Order</Text>
              <ChevronDown size={18} color="#CBD5E1" style={{ transform: [{ rotate: '-90deg' }] }} />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.quickHelpItem} onPress={() => Alert.alert('Payment Support', 'Redirecting to payment support...')}>
              <View style={[styles.iconBox, { backgroundColor: '#F0FDF4' }]}>
                <CreditCard size={20} color="#16A34A" />
              </View>
              <Text style={styles.quickHelpText}>Payment Issue</Text>
              <ChevronDown size={18} color="#CBD5E1" style={{ transform: [{ rotate: '-90deg' }] }} />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity style={styles.quickHelpItem}>
              <View style={[styles.iconBox, { backgroundColor: '#FFF7ED' }]}>
                <Package size={20} color="#EA580C" />
              </View>
              <Text style={styles.quickHelpText}>Delivery Complaint</Text>
              <ChevronDown size={18} color="#CBD5E1" style={{ transform: [{ rotate: '-90deg' }] }} />
            </TouchableOpacity>
          </View>
        </View>

        {/* FAQ Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>FREQUENTLY ASKED QUESTIONS</Text>
          <View style={styles.card}>
            {FAQ_DATA.map((faq, index) => (
              <View key={index}>
                <TouchableOpacity
                  style={styles.accordionHeader}
                  onPress={() => toggleAccordion(index)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.faqQuestion}>{faq.question}</Text>
                  {expandedIndex === index ? (
                    <ChevronUp size={20} color={Colors.primary} />
                  ) : (
                    <ChevronDown size={20} color="#94A3B8" />
                  )}
                </TouchableOpacity>
                {expandedIndex === index && (
                  <View style={styles.accordionContent}>
                    <Text style={styles.faqAnswer}>{faq.answer}</Text>
                  </View>
                )}
                {index < FAQ_DATA.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
          </View>
        </View>

        {/* Contact Support */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>CONTACT US</Text>
          <View style={styles.contactContainer}>
            <TouchableOpacity style={styles.contactCard} onPress={() => Alert.alert('Calling Support', 'Dialing +92 21 111-SDP-000...')}>
              <View style={styles.contactIconBox}>
                <Phone size={24} color={Colors.primary} />
              </View>
              <Text style={styles.contactLabel}>Call Us</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.contactCard}>
              <View style={[styles.contactIconBox, { backgroundColor: '#F0FDF4' }]}>
                <MessageSquare size={24} color="#16A34A" />
              </View>
              <Text style={styles.contactLabel}>Live Chat</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.contactCard} onPress={() => Alert.alert('Email Support', 'Opening mail client...')}>
              <View style={[styles.contactIconBox, { backgroundColor: '#F1F5F9' }]}>
                <Mail size={24} color="#64748B" />
              </View>
              <Text style={styles.contactLabel}>Email</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Report an Issue */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>REPORT AN ISSUE</Text>
          <View style={styles.reportCard}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.issueInput}
                placeholder="Describe what happened or what help you need..."
                placeholderTextColor="#94A3B8"
                multiline
                numberOfLines={4}
                value={issueText}
                onChangeText={setIssueText}
                textAlignVertical="top"
              />
            </View>
            <View style={styles.reportActions}>
              <TouchableOpacity style={styles.attachButton}>
                <Paperclip size={20} color="#64748B" />
                <Text style={styles.attachText}>Attach Photo</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.submitButton} onPress={handleSubmitIssue}>
                <Send size={18} color="#FFFFFF" style={{ marginRight: 8 }} />
                <Text style={styles.submitText}>Submit Request</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.footerInfo}>
          <HelpCircle size={40} color="#E2E8F0" strokeWidth={1.5} />
          <Text style={styles.footerText}>Need immediate help?</Text>
          <Text style={styles.footerSub}>Our team is available 24/7 for medical emergencies.</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default SupportScreen;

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
  },
  scrollContent: {
    paddingBottom: 20,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#94A3B8',
    letterSpacing: 1.2,
    marginBottom: 12,
    marginLeft: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  quickHelpItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickHelpText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginLeft: 14,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 4,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
    marginRight: 10,
  },
  accordionContent: {
    paddingBottom: 16,
    paddingRight: 10,
  },
  faqAnswer: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 20,
  },
  contactContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contactCard: {
    width: (width - 44) / 3,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  contactIconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  contactLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  reportCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  inputContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    padding: 12,
    marginBottom: 16,
  },
  issueInput: {
    fontSize: 14,
    color: '#1E293B',
    minHeight: 100,
  },
  reportActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  attachButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  attachText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    marginLeft: 6,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  footerInfo: {
    alignItems: 'center',
    marginTop: 40,
    paddingHorizontal: 40,
  },
  footerText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1E293B',
    marginTop: 12,
    marginBottom: 8,
  },
  footerSub: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
});
