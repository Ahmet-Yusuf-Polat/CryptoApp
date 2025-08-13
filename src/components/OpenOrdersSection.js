import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, commonStyles } from '../constants/theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function OpenOrdersSection() {
  const [showOptions, setShowOptions] = useState(false);
  const [hideOtherPairs, setHideOtherPairs] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.openOrdersHeader}>
        <Text 
          style={styles.openOrdersTitle} 
          numberOfLines={1} 
          adjustsFontSizeToFit
          allowFontScaling={false}
        >
          Open Orders
        </Text>

        <TouchableOpacity onPress={() => setShowOptions(!showOptions)}>
          <Text 
            style={styles.openOrdersMore} 
            numberOfLines={1} 
            adjustsFontSizeToFit
            allowFontScaling={false}
          >
            More
          </Text>
        </TouchableOpacity>
      </View>

   {showOptions && (
  <View style={styles.optionsContainer}>
    <View style={styles.optionAndCancelRow}>
      <TouchableOpacity 
        style={styles.optionRow}
        onPress={() => setHideOtherPairs(!hideOtherPairs)}
      >
        <View style={styles.checkboxContainer}>
          <Icon 
            name={hideOtherPairs ? "checkbox-marked" : "checkbox-blank-outline"} 
            size={24} 
            color={hideOtherPairs ? COLORS.primary : COLORS.textSecondary}
          />
        </View>
        <Text style={styles.optionText}>Hide Other Pairs</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.cancelAllButton}
        onPress={() => console.log('Cancel all pressed')}
      >
      <Text 
  style={styles.cancelAllButtonText} 
  numberOfLines={1} 
  adjustsFontSizeToFit
>
  Cancel all
</Text>

      </TouchableOpacity>
    </View>
    <View style={styles.emptyIconContainer}>
      <Icon name="file-cabinet" size={64} color={COLORS.textSecondary} />
    </View>
  </View>
)}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 5,
  },
  openOrdersHeader: {
    ...commonStyles.row,
    ...commonStyles.spaceBetween,
    alignItems: 'center',
    marginBottom: SPACING.medium,
  },
  openOrdersTitle: {
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
    color: COLORS.ba,
  },
  openOrdersMore: {
    fontSize: FONT_SIZES.small,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  optionsContainer: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.medium,

  },
  optionAndCancelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.small,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxContainer: {
    marginRight: SPACING.small,
  },
  optionText: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.textPrimary,
  },
  cancelAllButton: {
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.small,
    paddingHorizontal: SPACING.medium,
    borderRadius: BORDER_RADIUS.small,
    alignItems: 'center',
  },
  cancelAllButtonText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.medium,
    fontWeight: 'bold',
  },
  emptyIconContainer: {
    marginTop: SPACING.large,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
