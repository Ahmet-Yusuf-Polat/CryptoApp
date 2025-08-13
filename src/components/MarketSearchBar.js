import React from 'react';
import { StyleSheet } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

const MarketSearchBar = ({ searchQuery, setSearchQuery }) => (
  <Searchbar
    placeholder="Cryptocoin search"
    onChangeText={setSearchQuery}
    value={searchQuery}
    style={styles.searchBar}
    inputStyle={styles.searchBarInput}
    iconColor={COLORS.textSecondary}
    placeholderTextColor={COLORS.textSecondary}
  />
);

const styles = StyleSheet.create({
  searchBar: {
    marginVertical: SPACING.medium,
    borderRadius: BORDER_RADIUS.medium,
    backgroundColor: COLORS.surface,
    elevation: 2, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  searchBarInput: {
    minHeight: 40,
    fontSize: FONT_SIZES.medium,
    color: COLORS.textPrimary,
  },
});

export default MarketSearchBar;