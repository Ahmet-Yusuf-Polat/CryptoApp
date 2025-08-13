import React, { useEffect, useState, useMemo, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  Image,
} from 'react-native';
import { COLORS } from '../constants/theme';
 import styles from '../styles/styleMarketScreen';

import AppHeader from '../components/AppHeader';
import MarketSearchBar from '../components/MarketSearchBar';
import CryptoListItem from '../components/CryptoListItem';
import { connectMarketStream } from '../services/MarketService';

const screenWidth = Dimensions.get('window').width; 
const FilterButtons = ({ activeFilter, setActiveFilter }) => {
  const filters = ['All Coins', 'Most Trade', 'Most Lose', 'New Coin'];

  return (
    <View style={styles.filterContainer}>
      {filters.map((filter) => (
        <TouchableOpacity
          key={filter}
          style={[
            styles.filterButton,
            activeFilter === filter && styles.activeFilterButton
          ]}
          onPress={() => setActiveFilter(filter)}
        >
          <Text
            style={[
              styles.filterButtonText,
              activeFilter === filter && styles.activeFilterButtonText
            ]}
          >
            {filter}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default function MarketScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [cryptoData, setCryptoData] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All Coins');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const coinsMap = {};

    const ws = connectMarketStream((coin) => {
      coinsMap[coin.id] = coin;
      setCryptoData(Object.values(coinsMap));
      setLoading(false);
    });

    return () => {
      if (ws) ws.close();
    };
  }, []);

  const filteredData = useMemo(() => {
    if (!cryptoData || cryptoData.length === 0) return [];

    let filtered = [...cryptoData];

    if (activeFilter === 'Favorites') {
      filtered = filtered.filter(item => false);
    } else if (activeFilter === 'Gainers') {
      filtered = filtered.filter(item => item.changeType === 'positive');
    } else if (activeFilter === 'Losers') {
      filtered = filtered.filter(item => item.changeType === 'negative');
    }

    if (searchQuery.trim().length > 0) {
      filtered = filtered.filter(item =>
        item.symbol.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    filtered.sort((a, b) => a.symbol.localeCompare(b.symbol));
    return filtered;
  }, [cryptoData, activeFilter, searchQuery]);

  const renderItem = useCallback(({ item }) => {
    if (!item) return null;
    return <CryptoListItem item={item} />;
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeader
        title="Market"
        rightIcons={[{ name: 'filter-variant', onPress: () => console.log('Filter pressed') }]}
        showBorder={false}
      />

      <View style={styles.container}>
        <MarketSearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <FilterButtons activeFilter={activeFilter} setActiveFilter={setActiveFilter} />

        <View style={styles.listHeader}>
          <View style={styles.leftHeaderWrap}>
            <Text style={styles.pairTop}> Pair</Text>
            <View style={styles.usdtRow}>
              <Text style={styles.usdtText}>USDT </Text>
              <Image
                source={require('../../assets/upDown.jpg')}
                style={styles.sortImg}
              />
            </View>
          </View>
          <View style={styles.priceChangeContainer}>
            <Text style={styles.priceText}>Last{'\n'}Price </Text>

            <View style={styles.twentyFourWrap}>
              <Text style={styles.twentyFourTop}>24H </Text>
              <View style={styles.changeRow}>
                <Text style={styles.changeText}>Change </Text>
                <Image
                  source={require('../../assets/upDown.jpg')}
                  style={styles.sortImg}
                />
              </View>
            </View>
          </View>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} />
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : (
          <FlatList
            data={filteredData}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContent}
            initialNumToRender={7}
            windowSize={11}
            removeClippedSubviews={true}
            getItemLayout={(data, index) => ({ length: 100, offset: 100 * index, index })}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
