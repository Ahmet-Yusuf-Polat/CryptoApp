import React from 'react';
import { View, Text, FlatList, SafeAreaView } from 'react-native';
import useFavoritesStore from '../store/favoritesStore';
import CryptoListItem from '../components/CryptoListItem';
import AppHeader from '../components/AppHeader';
import styles from '../styles/styleFavoritesScreen';

function FavoritesScreen() {
  const favorites = useFavoritesStore((state) => state.favorites);

  const renderItem = React.useCallback(({ item }) => {
    return <CryptoListItem item={item} />;
  }, []);

  const handleSearchFavorites = () => {
    console.log('Search favorites tapped');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeader
        title="My Favorites"
        showBorder
        rightIcons={[
          { name: 'star', onPress: handleSearchFavorites },
        ]}
      />

      <View style={styles.container}>
        {favorites.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>You haven't added any favorites yet.</Text>
            <Text style={styles.emptySubText}>
              Swipe left on a coin in the Market screen to add it!
            </Text>
          </View>
        ) : (
          <FlatList
            data={favorites}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.flatListContent}
            initialNumToRender={7}
            windowSize={11}
            removeClippedSubviews
            getItemLayout={(data, index) => ({ length: 100, offset: 100 * index, index })}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

export default FavoritesScreen;
