import { StyleSheet } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, commonStyles } from '../constants/theme';

const styles = StyleSheet.create({
  headerContainer: {
    ...commonStyles.row,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.medium,
    paddingHorizontal: SPACING.medium,
    backgroundColor: COLORS.background,
    position: 'relative',
  },
  withBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.divider,
  },
  sideContainer: {
    minWidth: 48,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rightContainer: {
    justifyContent: 'flex-end',
  },
  headerIcon: {
    padding: SPACING.small / 2,
    marginLeft: SPACING.xsmall ?? 4,
  },
  headerTitle: {
    position: 'absolute',
    left: SPACING.medium,
    right: SPACING.medium,
    textAlign: 'center',
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
});

export default styles;
