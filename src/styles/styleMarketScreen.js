import { StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, commonStyles } from '../constants/theme';

const styles = StyleSheet.create({
  safeArea: {
    paddingTop: 30,
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: SPACING.medium,
    backgroundColor: COLORS.background,
  },
  filterContainer: { flexDirection: 'row' },
  filterButton: {
    borderRadius: BORDER_RADIUS.large,
    backgroundColor: COLORS.surface,
    marginRight: SPACING.small,
    marginBottom: SPACING.small,
    borderWidth: 1,
    borderColor: COLORS.divider,
    minWidth: 80,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeFilterButton: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterButtonText: { color: COLORS.textPrimary, fontSize: FONT_SIZES.small, fontWeight: '500' },
  activeFilterButtonText: { color: COLORS.surface },

  listHeader: {
    ...commonStyles.row,
    ...commonStyles.spaceBetween,
    paddingVertical: SPACING.small,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
    marginBottom: SPACING.small,
    alignItems: 'center',
  },
  leftHeaderWrap: { flex: 1, marginRight: 5 },
  pairTop: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
    textAlign: 'start',
  },
  usdtRow: { marginTop: 2, flexDirection: 'row' },
  usdtText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
    textAlign: 'center',
    includeFontPadding: false,
  },
  priceChangeContainer: { flexDirection: 'row', flex: 2, justifyContent: 'flex-end' },
  priceText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
    textAlign: 'left',
    marginLeft: 10,
  },

  twentyFourWrap: { alignItems: 'center', justifyContent: 'center', marginLeft: 5 },
  twentyFourTop: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
    textAlign: 'center',
    includeFontPadding: false,
  },
  changeRow: { marginTop: 2, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  changeText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
    textAlign: 'center',
    includeFontPadding: false,
  },

  sortImg: { width: 8, height: 8, resizeMode: 'contain', marginLeft: 0 },

  flatListContent: { paddingBottom: SPACING.large * 2 },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  errorText: { color: COLORS.danger, fontSize: FONT_SIZES.medium, textAlign: 'center' },
});

export default styles;
