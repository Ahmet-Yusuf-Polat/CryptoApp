import React from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, commonStyles } from '../constants/theme';
import AppHeader from '../components/AppHeader';
import OrderBookSection from '../components/OrderBookSection';
import TradeFormSection from '../components/TradeFormSection';
import OpenOrdersSection from '../components/OpenOrdersSection';
import styles from '../styles/styleTradeScreen';

const screenWidth = Dimensions.get('window').width;

function TradeScreen() {
  const handleChartPress = () => {
    console.log('Chart icon pressed');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeader
        title="Trade"
        rightIcons={[{ name: 'file-document-outline', onPress: handleChartPress }]}
      />

      <ScrollView contentContainerStyle={styles.scrollViewContent}>
        <View style={styles.topInfoContainer}>
          <View style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.btcUsdtText}>BTC/USDT </Text>
              <Icon name="chevron-down" size={FONT_SIZES.large} color={COLORS.textPrimary} />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
              <Text style={styles.currentPrice}>30,113.80 </Text>
              <Text style={styles.approxPrice}>≈$30,113.80 </Text>
              <Text style={[styles.changePercent, { minWidth: 50, textAlign: 'right' }]}>+2.76%</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.chartIconContainer} onPress={handleChartPress}>
            <Icon name="chart-line" size={24} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>
        <View style={styles.mainContent}>
          <OrderBookSection />
          <TradeFormSection />
        </View>
        <OpenOrdersSection />
      </ScrollView>
    </SafeAreaView>
  );
}

export default TradeScreen;
