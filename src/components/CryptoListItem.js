import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, commonStyles } from '../constants/theme';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import useFavoritesStore from '../store/favoritesStore';

const screenWidth = Dimensions.get('window').width;
const CHART_REFRESH_MS = 1000; 
const CHART_WIDTH = Math.round(screenWidth * 0.26); 
const CHART_HEIGHT = 40;
const RIGHT_WIDTH = Math.round(screenWidth * 0.30); 

const CHANGE_COL_WIDTH = 46;                            
const PRICE_COL_WIDTH = RIGHT_WIDTH - CHANGE_COL_WIDTH;  

const miniChartConfig = {
  backgroundGradientFrom: COLORS.surface,
  backgroundGradientTo: COLORS.surface,
  decimalPlaces: 2,
  color: (opacity = 1) => `rgba(13, 110, 253, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  style: { borderRadius: BORDER_RADIUS.small },
  propsForDots: { r: '0' },
  propsForBackgroundLines: { strokeDasharray: '', strokeWidth: 0 },
  fillShadowGradientFrom: COLORS.primary,
  fillShadowGradientTo: COLORS.primary,
  fillShadowGradientFromOpacity: 0.1,
  fillShadowGradientToOpacity: 0,
};

function parseChangeToNumber(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  const s = String(value ?? '')
    .trim()
    .replace(/\u2212/g, '-')  
    .replace(/%/g, '')         
    .replace(/\s+/g, '')       
    .replace(/[^\d+.\-]/g, ''); 
  const n = parseFloat(s);
  return Number.isNaN(n) ? 0 : n;
}

const CryptoListItem = React.memo(({ item }) => {

  const addFavorite = useFavoritesStore((state) => state.addFavorite);
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite);
  const isFavorite = useFavoritesStore((state) => state.isFavorite(item.id));
  const formatFixed2 = React.useCallback((value) => {
    const n = Number(value);
    if (!Number.isFinite(n)) return '0.00';
    return n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }, []);

  const changeNum = React.useMemo(() => parseChangeToNumber(item.change), [item.change]);
  const sign = React.useMemo(() => {
    if (changeNum > 0) return 1;
    if (changeNum < 0) return -1;
    if (item.changeType === 'positive') return 1;
    if (item.changeType === 'negative') return -1;
    return 0;
  }, [changeNum, item.changeType]);

  const badgeBg =
    sign > 0 ? COLORS.success : sign < 0 ? COLORS.danger : COLORS.textSecondary;
  const chartLineColor = sign < 0 ? COLORS.danger : COLORS.primary;

  const itemChartConfig = {
    ...miniChartConfig,
    color: () => chartLineColor,
    fillShadowGradientFrom: chartLineColor,
    fillShadowGradientTo: chartLineColor,
  };

  const latestChartDataRef = React.useRef(item.chartData);
  React.useEffect(() => {
    latestChartDataRef.current = item.chartData;
  }, [item.chartData]);

  const initialSeries = React.useMemo(() => {
    if (item.chartData && item.chartData.length > 0) return item.chartData;
    return Array.from({ length: 20 }, () => Math.random() * 50 + 50);
  }, [item.id]);

  const [displayChartData, setDisplayChartData] = React.useState(initialSeries);

  React.useEffect(() => {
    setDisplayChartData(initialSeries);
  }, [initialSeries]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      const next =
        latestChartDataRef.current && latestChartDataRef.current.length > 0
          ? latestChartDataRef.current
          : Array.from({ length: 25 }, () => Math.random() * 50 + 50);
      setDisplayChartData(next);
    }, CHART_REFRESH_MS);
    return () => clearInterval(interval);
  }, []);

  const generatedChartData = displayChartData;

  const renderRightActions = () => {
    const handleFavoriteToggle = () => {
      if (isFavorite) removeFavorite(item.id);
      else addFavorite(item);
    };

    return (
      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={handleFavoriteToggle}
        activeOpacity={0.8}
      >
        <Icon name={isFavorite ? 'star' : 'star-outline'} size={24} color={COLORS.surface} />
        <Text style={styles.favoriteButtonText}>
          {isFavorite ? 'Remove Favorites' : 'Add to Favorites'}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <Swipeable
      renderRightActions={renderRightActions}
      overshootRight={false}
      rightThreshold={screenWidth * 0.2}
      containerStyle={styles.swipeableContainer}
    >
      <View style={styles.listItemContainer}>
    
        <View style={styles.listItemLeft}>
          <Text style={styles.listItemSymbol}>
            {item.symbol}/<Text style={styles.listItemPair}>{item.pair}</Text>
          </Text>
          <Text style={styles.listItemVolume}>Vol {item.volume?.toLocaleString()}</Text>
        </View>
        <View style={styles.listItemChart}>
          <Text style={styles.listItemTopPrice} numberOfLines={1}>
            Top price {formatFixed2(item.topPrice)}
          </Text>

          <LineChart
            data={{ datasets: [{ data: generatedChartData }] }}
            width={CHART_WIDTH}
            height={CHART_HEIGHT}
            chartConfig={itemChartConfig}
            withHorizontalLabels={false}
            withVerticalLabels={false}
            withDots={false}
            withInnerLines={false}
            withOuterLines={false}
            bezier
            style={{ paddingRight: 0 }}
          />

          <Text style={styles.listItemLowPrice} numberOfLines={1}>
            Low price {formatFixed2(item.lowPrice)}
          </Text>
        </View>
        <View style={styles.listItemRight}>
          <View style={styles.priceCol}>
            <Text style={styles.listItemPrice} numberOfLines={1}>
              {formatFixed2(item.price)}
            </Text>
          </View>

          <View style={styles.changeCol}>
            <Text style={[styles.changeBadge, { backgroundColor: badgeBg }]}>
              {formatFixed2(changeNum)}%
            </Text>
          </View>
        </View>
      </View>
    </Swipeable>
  );
});

const styles = StyleSheet.create({
  swipeableContainer: {
    marginBottom: SPACING.small,
    borderRadius: BORDER_RADIUS.medium,
    overflow: 'hidden',
  },
  listItemContainer: {
    ...commonStyles.row,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.medium,
    padding: SPACING.medium,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    minHeight: CHART_HEIGHT + SPACING.medium * 2,
  },
  listItemLeft: {
    flex: 1,
    minWidth: 90,
    paddingRight: SPACING.small,
  },
  listItemSymbol: { fontSize: 12, fontWeight: 'bold', color: COLORS.textPrimary },
  listItemPair: { fontSize: 12, color: COLORS.textSecondary },
  listItemVolume: { fontSize: 9, color: COLORS.textSecondary, marginTop: SPACING.small / 2 },
  listItemChart: {
    width: CHART_WIDTH,
    height: CHART_HEIGHT,
    ...commonStyles.centered,
    position: 'relative',
    flexShrink: 0,
    marginHorizontal: SPACING.small,
  },
  listItemTopPrice: {
    position: 'absolute',
    top: -SPACING.small,
    fontSize: 9,
    color: COLORS.textSecondary,
    zIndex: 1,
  },
  listItemLowPrice: {
    position: 'absolute',
    bottom: -SPACING.small,
    fontSize: 9,
    color: COLORS.textSecondary,
    zIndex: 1,
  },
  listItemRight: {
    width: RIGHT_WIDTH,
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  priceCol: {
    width: PRICE_COL_WIDTH,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 0,
  },
  changeCol: {
    width: CHANGE_COL_WIDTH,  
    alignItems: 'stretch',       
    justifyContent: 'center',
    marginLeft: 6,
  },

  listItemPrice: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontVariant: ['tabular-nums'], 
  },
  changeBadge: {
    width: '100%',             
    fontSize: 10,
    fontWeight: 'bold',
    color: COLORS.surface,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.small,
    overflow: 'hidden',
    fontVariant: ['tabular-nums'],
    textAlign: 'right',
    includeFontPadding: false,
  },

  favoriteButton: {
    backgroundColor: 'orange',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    borderTopRightRadius: BORDER_RADIUS.medium,
    borderTopEndRadius: BORDER_RADIUS.medium,
    paddingHorizontal: SPACING.small,
  },
  favoriteButtonText: {
    color: COLORS.textPrimary,
    fontSize: 12,
    marginTop: SPACING.small / 2,
    textAlign: 'center',
  },
});

export default CryptoListItem;
