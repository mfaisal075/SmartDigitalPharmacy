import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '../theme/Colors';

const ColorPalette = () => {
  const colorList = [
    { name: 'Primary (Medical Blue)', hex: Colors.primary },
    { name: 'Secondary (Teal Green)', hex: Colors.secondary },
    { name: 'Background (Light Grey White)', hex: Colors.background },
    { name: 'Card (White)', hex: Colors.card },
    { name: 'Text Primary (Dark Gray)', hex: Colors.textPrimary },
    { name: 'Text Secondary (Muted Gray)', hex: Colors.textSecondary },
    { name: 'Border', hex: Colors.border },
    { name: 'Success', hex: Colors.success },
    { name: 'Error', hex: Colors.error },
    { name: 'Warning', hex: Colors.warning },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Color Palette</Text>
      <View style={styles.paletteGrid}>
        {colorList.map((item, index) => (
          <View key={index} style={styles.colorItem}>
            <View style={[styles.colorBox, { backgroundColor: item.hex, borderColor: Colors.border, borderWidth: item.hex === '#FFFFFF' ? 1 : 0 }]} />
            <View style={styles.colorInfo}>
              <Text style={styles.colorName}>{item.name}</Text>
              <Text style={styles.colorHex}>{item.hex}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 20,
    marginTop: 40,
  },
  paletteGrid: {
    gap: 16,
  },
  colorItem: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  colorBox: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  colorInfo: {
    marginLeft: 16,
    flex: 1,
  },
  colorName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  colorHex: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontFamily: 'monospace',
    marginTop: 4,
  },
});

export default ColorPalette;
