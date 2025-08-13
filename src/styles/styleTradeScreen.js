// src/styles/styleTradeScreen.js
import { StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, commonStyles } from '../constants/theme';

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: 30,
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.medium,
    paddingBottom: SPACING.large * 2,
  },
  topInfoContainer: {
    ...commonStyles.row,
    ...commonStyles.spaceBetween,
    alignItems: 'center',
    paddingVertical: SPACING.medium,
    marginBottom: SPACING.medium,
  },
  btcUsdtText: {
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  currentPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.success,
    marginTop: SPACING.small / 2,
  },
  approxPrice: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: 'normal',
  },
  changePercent: {
    fontSize: 14,
    color: COLORS.success,
    fontWeight: 'bold',
  },
  chartIconContainer: {
    padding: SPACING.small,
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.small,
  },
  mainContent: {
    ...commonStyles.row,
    flex: 1,
    justifyContent: 'space-between',
  },
});

export default styles;
