import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
  PermissionsAndroid,
  Platform,
  Alert,
  Modal,
} from 'react-native';


import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Menu,
  Camera,
  Image as ImageIcon,
  X,
  MapPin,
  ChevronRight,
  ArrowLeft,
  FileText,
  RefreshCw,
  Briefcase,
  Home as HomeIcon,
  Check,
  Plus,
} from 'lucide-react-native';

import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme/Colors';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';


const { width, height } = Dimensions.get('window');

const MOCK_ADDRESSES = [
  {
    id: '1',
    type: 'Home',
    address: 'House #42, Street 7, Sector F-10/4, Islamabad',
    icon: HomeIcon,
  },
  {
    id: '2',
    type: 'Office',
    address: 'Blue Area, 4th Floor, Saudi Pak Tower, Islamabad',
    icon: Briefcase,
  },
];


const INITIAL_ADDRESSES = [
  {
    id: '1',
    type: 'Home',
    address: 'House #42, Street 7, Sector F-10/4, Islamabad',
    icon: HomeIcon,
  },
  {
    id: '2',
    type: 'Office',
    address: 'Blue Area, 4th Floor, Saudi Pak Tower, Islamabad',
    icon: Briefcase,
  },
];

const UploadPrescriptionScreen = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [notes, setNotes] = useState('');
  
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [selectedAddress, setSelectedAddress] = useState(INITIAL_ADDRESSES[0]);
  const [isAddressModalVisible, setIsAddressModalVisible] = useState(false);
  
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddressType, setNewAddressType] = useState('');
  const [newAddressText, setNewAddressText] = useState('');



  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'Smart Digital Pharmacy needs access to your camera to take photos of prescriptions.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const handleImagePick = async (type: 'camera' | 'gallery') => {
    try {
      if (type === 'camera') {
        const hasPermission = await requestCameraPermission();
        if (!hasPermission) {
          Alert.alert('Permission Denied', 'Camera access is required to take photos of prescriptions.');
          return;
        }
      }

      const options = {
        mediaType: 'photo' as const,
        quality: 0.8 as const,
        maxWidth: 1200,
        maxHeight: 1200,
        saveToPhotos: true,
      };

      const result = type === 'camera' 
        ? await launchCamera(options) 
        : await launchImageLibrary(options);

      if (result.didCancel) {
        console.log('User cancelled image picker');
      } else if (result.errorCode) {
        console.log('ImagePicker Error: ', result.errorMessage);
        Alert.alert('Error', result.errorMessage || 'Something went wrong while picking the image');
      } else if (result.assets && result.assets.length > 0) {
        setSelectedImage(result.assets[0].uri || null);
      }
    } catch (error) {
      console.error('Image picking failed:', error);
      Alert.alert('Error', 'Failed to pick image');
    }
  };


  const handleRemoveImage = () => {
    setSelectedImage(null);
  };

  const handleSaveNewAddress = () => {
    if (!newAddressType || !newAddressText) {
      Alert.alert('Missing Info', 'Please provide both address type and full address.');
      return;
    }

    const newAddress = {
      id: Date.now().toString(),
      type: newAddressType,
      address: newAddressText,
      icon: MapPin, // Default icon for new addresses
    };

    setAddresses([...addresses, newAddress]);
    setSelectedAddress(newAddress);
    setIsAddingAddress(false);
    setIsAddressModalVisible(false);
    
    // Reset form
    setNewAddressType('');
    setNewAddressText('');
  };


  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            onPress={() => navigation.openDrawer()}
            style={styles.headerButton}
          >
            <Menu size={24} color="#1E293B" />
          </TouchableOpacity>

        </View>
        <Text style={styles.headerTitle}>Upload Prescription</Text>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerButton}>
            <FileText size={22} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Upload Section */}
        {!selectedImage ? (
          <View style={styles.uploadCardContainer}>
            <TouchableOpacity
              style={styles.uploadCard}
              activeOpacity={0.7}
              onPress={() => handleImagePick('gallery')}
            >
              <View style={styles.uploadIconContainer}>
                <ImageIcon size={40} color={Colors.primary} />
              </View>
              <Text style={styles.uploadTitle}>Tap to upload prescription</Text>
              <Text style={styles.uploadSubtitle}>Upload image or take a photo</Text>
              
              <View style={styles.uploadActions}>
                <TouchableOpacity 
                  style={styles.uploadActionItem}
                  onPress={() => handleImagePick('camera')}
                >
                  <Camera size={20} color={Colors.textSecondary} />
                  <Text style={styles.uploadActionText}>Camera</Text>
                </TouchableOpacity>
                <View style={styles.uploadActionDivider} />
                <TouchableOpacity 
                  style={styles.uploadActionItem}
                  onPress={() => handleImagePick('gallery')}
                >
                  <ImageIcon size={20} color={Colors.textSecondary} />
                  <Text style={styles.uploadActionText}>Gallery</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          /* Preview Section */
          <View style={styles.previewContainer}>
            <View style={styles.previewCard}>
              <Image source={{ uri: selectedImage }} style={styles.previewImage} />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={handleRemoveImage}
                activeOpacity={0.8}
              >
                <X size={16} color="#FFFFFF" strokeWidth={3} />
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.replaceButton}
                onPress={() => handleImagePick('gallery')}
                activeOpacity={0.8}
              >
                <RefreshCw size={16} color={Colors.primary} style={{ marginRight: 6 }} />
                <Text style={styles.replaceButtonText}>Replace</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.uploadSuccessBadge}>
              <Text style={styles.uploadSuccessText}>Successfully Selected</Text>
            </View>
          </View>
        )}

        {/* Notes Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Notes (Optional)</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.notesInput}
              placeholder="E.g. Need urgent delivery, special instructions..."
              placeholderTextColor={Colors.textSecondary}
              multiline
              numberOfLines={4}
              value={notes}
              onChangeText={setNotes}
              textAlignVertical="top"
            />
          </View>
        </View>

        {/* Address Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Delivery Address</Text>
            <TouchableOpacity onPress={() => setIsAddressModalVisible(true)}>
              <Text style={styles.editButtonText}>Change</Text>
            </TouchableOpacity>

          </View>
          <TouchableOpacity 
            style={styles.addressCard} 
            activeOpacity={0.8}
            onPress={() => setIsAddressModalVisible(true)}
          >
            <View style={styles.addressIconBox}>
              <selectedAddress.icon size={22} color={Colors.primary} />
            </View>
            <View style={styles.addressInfo}>
              <Text style={styles.addressType}>{selectedAddress.type} Address</Text>
              <Text style={styles.addressText}>
                {selectedAddress.address}
              </Text>
            </View>
            <ChevronRight size={20} color={Colors.textSecondary} />
          </TouchableOpacity>

        </View>

        {/* Benefits/Info */}
        <View style={styles.infoBox}>
          <View style={styles.infoIconBox}>
            <FileText size={18} color={Colors.secondary} />
          </View>
          <Text style={styles.infoText}>
            Your prescription will be reviewed by a licensed pharmacist before processing.
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Fixed Footer Action */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueButton, !selectedImage && styles.continueButtonDisabled]}
          activeOpacity={0.8}
          disabled={!selectedImage}
          onPress={() => navigation.navigate('NearbyPharmacies')}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>

      </View>
      {/* Address Selection Modal */}
      <Modal
        visible={isAddressModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsAddressModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsAddressModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalIndicator} />
              <Text style={styles.modalTitle}>
                {isAddingAddress ? 'Add New Address' : 'Select Delivery Address'}
              </Text>
            </View>

            {isAddingAddress ? (
              <View style={styles.addAddressForm}>
                <View style={styles.formItem}>
                  <Text style={styles.formLabel}>Address Type</Text>
                  <TextInput
                    style={styles.formInput}
                    placeholder="E.g. Other, Parents, Pharmacy"
                    placeholderTextColor={Colors.textSecondary}
                    value={newAddressType}
                    onChangeText={setNewAddressType}
                  />
                </View>

                <View style={styles.formItem}>
                  <Text style={styles.formLabel}>Full Address</Text>
                  <TextInput
                    style={[styles.formInput, styles.formInputArea]}
                    placeholder="Enter complete address details"
                    placeholderTextColor={Colors.textSecondary}
                    multiline
                    numberOfLines={3}
                    value={newAddressText}
                    onChangeText={setNewAddressText}
                    textAlignVertical="top"
                  />
                </View>

                <View style={styles.formActions}>
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() => setIsAddingAddress(false)}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.saveButton}
                    onPress={handleSaveNewAddress}
                  >
                    <Text style={styles.saveButtonText}>Save Address</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <ScrollView showsVerticalScrollIndicator={false}>
                {addresses.map((item) => {
                  const isSelected = selectedAddress.id === item.id;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.modalAddressCard,
                        isSelected && styles.modalAddressCardSelected,
                      ]}
                      onPress={() => {
                        setSelectedAddress(item);
                        setIsAddressModalVisible(false);
                      }}
                    >
                      <View
                        style={[
                          styles.modalAddressIconBox,
                          isSelected && styles.modalAddressIconBoxSelected,
                        ]}
                      >
                        <item.icon
                          size={20}
                          color={isSelected ? '#FFFFFF' : Colors.primary}
                        />
                      </View>
                      <View style={styles.modalAddressInfo}>
                        <Text style={styles.modalAddressType}>{item.type}</Text>
                        <Text style={styles.modalAddressText}>{item.address}</Text>
                      </View>
                      {isSelected && (
                        <View style={styles.checkIconBox}>
                          <Check size={18} color={Colors.primary} strokeWidth={3} />
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}

                <TouchableOpacity
                  style={styles.addAddressButton}
                  onPress={() => setIsAddingAddress(true)}
                >
                  <Plus size={20} color={Colors.textSecondary} />
                  <Text style={styles.addAddressText}>Add New Address</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>

  );
};

export default UploadPrescriptionScreen;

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
  headerButton: {
    padding: 8,
    marginLeft: -8,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  uploadCardContainer: {
    marginBottom: 24,
  },
  uploadCard: {
    backgroundColor: '#F0F7FF',
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
  },
  uploadIconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  uploadTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  uploadSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 24,
  },
  uploadActions: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  uploadActionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  uploadActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginLeft: 8,
  },
  uploadActionDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#E2E8F0',
  },
  previewContainer: {
    marginBottom: 24,
    alignItems: 'center',
  },
  previewCard: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  removeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#EF4444',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  replaceButton: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  replaceButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  uploadSuccessBadge: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: -15,
    zIndex: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  uploadSuccessText: {
    color: '#059669',
    fontSize: 12,
    fontWeight: '700',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  inputContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  notesInput: {
    fontSize: 15,
    color: Colors.textPrimary,
    minHeight: 100,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  addressIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F0F7FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addressInfo: {
    flex: 1,
    marginLeft: 12,
  },
  addressType: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  addressText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDFA',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#CCFBF1',
  },
  infoIconBox: {
    marginRight: 10,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: '#0F766E',
    lineHeight: 18,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 10,
  },
  continueButton: {
    backgroundColor: Colors.primary,
    borderRadius: 16,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  continueButtonDisabled: {
    backgroundColor: '#94A3B8',
    shadowOpacity: 0,
    elevation: 0,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: height * 0.7,
  },
  modalHeader: {
    alignItems: 'center',
    paddingVertical: 16,
    marginBottom: 8,
  },
  modalIndicator: {
    width: 40,
    height: 4,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  modalAddressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  modalAddressCardSelected: {
    backgroundColor: '#F0F7FF',
    borderColor: Colors.primary,
  },
  modalAddressIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalAddressIconBoxSelected: {
    backgroundColor: Colors.primary,
  },
  modalAddressInfo: {
    flex: 1,
    marginLeft: 12,
  },
  modalAddressType: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  modalAddressText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  checkIconBox: {
    marginLeft: 8,
  },
  addAddressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderStyle: 'dashed',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    marginTop: 8,
  },
  addAddressText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginLeft: 8,
  },
  addAddressForm: {
    paddingTop: 8,
  },
  formItem: {
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  formInput: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  formInputArea: {
    minHeight: 80,
  },
  formActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  saveButton: {
    flex: 2,
    backgroundColor: Colors.primary,
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 12,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});


