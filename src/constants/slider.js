import { SPACING, BORDER_RADIUS, COLORS, FONT_SIZES } from './theme';

export const SLIDER_CONSTANTS = {
  MIN_VALUE: 0,
  MAX_VALUE: 100,
  STEP: 1,
  MARKS_COUNT: 4,
};

export const SLIDER_STYLES = {
  container: {
    marginBottom: SPACING.medium,
    alignItems: 'center',
    width: '100%',
  },
  percentageText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.small / 2,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  marksContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
    marginTop: -20,
  },
  mark: {
    width: 2,
    height: 8,
    backgroundColor: COLORS.textSecondary,
    borderRadius: 1,
  },
  valueContainer: {
    paddingTop: 8,
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.small,
    paddingVertical: 8,
    borderRadius: BORDER_RADIUS.small,
    marginTop: SPACING.small,
    width: '100%',
  },
  valueText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textPrimary,
    textAlign: 'center',
    fontWeight: 'bold',
  },
};