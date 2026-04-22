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
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  ChevronRight,
  ChevronDown,
  Phone,
  Mail,
  MessageSquare,
  ShoppingBag,
  Truck,
  CreditCard,
  Send,
  Paperclip,
  HelpCircle,
} from 'lucide-react-native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQS = [
  {
    question: 'How to accept orders?',
    answer: 'To accept an order, go to the "Orders" screen, select a pending order, and tap the "Accept Order" button at the bottom of the details page.',
  },
  {
    question: 'How to assign delivery?',
    answer: 'Once an order is marked as "Preparing", you will see an "Assign Delivery" button. Tap it to select an available delivery partner.',
  },
  {
    question: 'How to manage inventory?',
    answer: 'You can manage your inventory by navigating to the "Inventory" section from the sidebar menu to update stock levels and pricing.',
  },
];

const PharmacySupportScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const toggleFaq = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedFaq(expandedFaq === index ? null : index);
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
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick Help</Text>
        </View>
        <View style={styles.quickHelpCard}>
          <TouchableOpacity style={styles.helpItem}>
            <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
              <ShoppingBag size={20} color="#2A7FFF" />
            </View>
            <Text style={styles.helpText}>Order Issues</Text>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.helpItem}>
            <View style={[styles.iconBox, { backgroundColor: '#F0FDF4' }]}>
              <Truck size={20} color="#00A896" />
            </View>
            <Text style={styles.helpText}>Delivery Issues</Text>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.helpItem}>
            <View style={[styles.iconBox, { backgroundColor: '#FFF7ED' }]}>
              <CreditCard size={20} color="#EA580C" />
            </View>
            <Text style={styles.helpText}>Payment Queries</Text>
            <ChevronRight size={18} color="#94A3B8" />
          </TouchableOpacity>
        </View>

        {/* FAQ Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        </View>
        {FAQS.map((faq, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.faqItem}
            onPress={() => toggleFaq(index)}
            activeOpacity={0.7}
          >
            <View style={styles.faqHeader}>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              {expandedFaq === index ? (
                <ChevronDown size={20} color="#2A7FFF" />
              ) : (
                <ChevronRight size={20} color="#94A3B8" />
              )}
            </View>
            {expandedFaq === index && (
              <View style={styles.faqAnswerContainer}>
                <Text style={styles.faqAnswer}>{faq.answer}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* Contact Support Card */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
        </View>
        <View style={styles.contactCard}>
          <View style={styles.contactRow}>
            <TouchableOpacity style={styles.contactOption}>
              <View style={[styles.contactIcon, { backgroundColor: '#F0F7FF' }]}>
                <Phone size={22} color="#2A7FFF" />
              </View>
              <Text style={styles.contactLabel}>Call Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactOption}>
              <View style={[styles.contactIcon, { backgroundColor: '#F0FDF4' }]}>
                <Mail size={22} color="#00A896" />
              </View>
              <Text style={styles.contactLabel}>Email Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.contactOption}>
              <View style={[styles.contactIcon, { backgroundColor: '#F5F3FF' }]}>
                <MessageSquare size={22} color="#7C3AED" />
              </View>
              <Text style={styles.contactLabel}>Chat Support</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Report Issue Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Report an Issue</Text>
        </View>
        <View style={styles.reportCard}>
          <TextInput
            style={styles.textArea}
            placeholder="Describe your issue in detail..."
            placeholderTextColor="#94A3B8"
            multiline
            numberOfLines={4}
            value={message}
            onChangeText={setMessage}
            textAlignVertical="top"
          />
          <TouchableOpacity style={styles.attachmentButton}>
            <Paperclip size={18} color="#64748B" style={{ marginRight: 8 }} />
            <Text style={styles.attachmentText}>Attach screenshot/document (Optional)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.submitButton}>
            <Send size={18} color="#FFFFFF" style={{ marginRight: 10 }} />
            <Text style={styles.submitText}>Submit Report</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default PharmacySupportScreen;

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
  sectionHeader: {
    marginBottom: 12,
    marginTop: 8,
    paddingHorizontal: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  quickHelpCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 8,
    marginBottom: 24,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  helpItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  helpText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#1E293B',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginLeft: 68,
  },
  faqItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '700',
    color: '#334155',
    flex: 1,
    paddingRight: 10,
  },
  faqAnswerContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  faqAnswer: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 20,
    fontWeight: '500',
  },
  contactCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  contactOption: {
    flex: 1,
    alignItems: 'center',
  },
  contactIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  contactLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    textAlign: 'center',
  },
  reportCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  textArea: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    height: 120,
    fontSize: 14,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  attachmentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  attachmentText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2A7FFF',
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: '#2A7FFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
