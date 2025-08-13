import React, { useCallback, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal } from 'react-native';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';

const MOCK_ORDER_BOOK_DATA = {
  bids: [
    { price: 30113.84, amount: 1.76676 },
    { price: 30113.80, amount: 2.20046 },
    { price: 30113.75, amount: 9.25320 },
    { price: 30113.70, amount: 6.98019 },
    { price: 30113.66, amount: 6.14111 },
    { price: 30113.60, amount: 2.11890 },
    { price: 30113.55, amount: 3.00018 },
    { price: 30113.50, amount: 9.92881 },
    { price: 30113.45, amount: 1.18708 },
    { price: 30113.40, amount: 4.49994 },
  ],
  asks: [
    { price: 30114.20, amount: 2.54321 },
    { price: 30114.15, amount: 1.87654 },
    { price: 30114.10, amount: 3.98765 },
    { price: 30114.05, amount: 5.43210 },
    { price: 30114.00, amount: 4.32109 },
    { price: 30113.95, amount: 2.10987 },
    { price: 30113.90, amount: 6.54321 },
    { price: 30113.85, amount: 3.21098 },
    { price: 30113.83, amount: 1.09876 },
    { price: 30113.81, amount: 5.67890 },
  ],
};

const InlineDropdown = ({ options, selected, onSelect, buttonWidth, buttonTextStyle }) => {
  const [visible, setVisible] = useState(false);

  return (
    <View>
      <TouchableOpacity
        style={[styles.pillButton, { width: buttonWidth }]}
        onPress={() => setVisible(true)}
      >
        <Text
          style={[styles.pillButtonText, buttonTextStyle]}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {selected}
        </Text>
        <Text style={styles.arrow}>▼</Text>
      </TouchableOpacity>

      <Modal transparent visible={visible} animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setVisible(false)}
          activeOpacity={1}
        >
          <View style={styles.dropdownMenu}>
            {options.map((opt) => (
              <TouchableOpacity
                key={opt}
                style={styles.dropdownItem}
                onPress={() => {
                  onSelect(opt);
                  setVisible(false);
                }}
              >
                <Text style={styles.dropdownItemText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default function OrderBookSection() {
  const [selectedOrderBkNo, setSelectedOrderBkNo] = useState('10');
  const [selectedUnit, setSelectedUnit] = useState('0.00001');

  const renderOrderBookItem = useCallback(({ item, type }) => {
    const isBid = type === 'bid';
    const textColor = isBid ? COLORS.success : COLORS.danger;
    return (
      <View style={styles.orderBookRow}>
        <Text style={[styles.orderBookPrice, { color: textColor }]}>
          {item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 8 })}
        </Text>
        <Text style={styles.orderBookAmount}>
          {item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 8 })}
        </Text>
      </View>
    );
  }, []);

  return (
    <View style={styles.container}>

      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text
            style={styles.headerLabel}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            Order bk No.
          </Text>
        </View>
        <View style={{ flex: 1, alignItems: 'flex-end' }}>
          <Text
            style={styles.headerLabel}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            Unit
          </Text>
        </View>
      </View>
      <View style={styles.inlineRow}>
        <InlineDropdown
          options={['10', '20', '50']}
          selected={selectedOrderBkNo}
          onSelect={setSelectedOrderBkNo}
          buttonWidth={60}
          buttonTextStyle={{ fontSize: FONT_SIZES.small, fontWeight: '600' }}
        />
        <InlineDropdown
          options={['0.00001', '0.00005', '0.00010']}
          selected={selectedUnit}
          onSelect={setSelectedUnit}
          buttonWidth={80}
          buttonTextStyle={{ fontSize: FONT_SIZES.small, fontWeight: '600' }}
        />
      </View>
      <View style={styles.orderBookListHeader}>
        <Text style={[styles.orderBookListHeaderText, { textAlign: 'left' }]}>Price</Text>
        <Text style={[styles.orderBookListHeaderText, { textAlign: 'right' }]}>Amount</Text>
      </View>
      <FlatList
        data={MOCK_ORDER_BOOK_DATA.asks}
        renderItem={({ item }) => renderOrderBookItem({ item, type: 'ask' })}
        keyExtractor={(item, index) => `ask-${item.price}-${index}`}
        scrollEnabled={false}
        contentContainerStyle={styles.orderBookFlatListContent}
      />
      <FlatList
        data={MOCK_ORDER_BOOK_DATA.bids}
        renderItem={({ item }) => renderOrderBookItem({ item, type: 'bid' })}
        keyExtractor={(item, index) => `bid-${item.price}-${index}`}
        scrollEnabled={false}
        contentContainerStyle={styles.orderBookFlatListContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 0.48,
    backgroundColor: COLORS.background,

    padding: SPACING.small,

  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
    paddingHorizontal: 2,
  },
  headerLabel: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
  },
  inlineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.small,
  },
  pillButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 6,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    borderWidth: 0,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  pillButtonText: {
    color: COLORS.textPrimary,
    flexShrink: 1,
    textAlign: 'center',
  },
  arrow: {
    fontSize: 10,
    marginLeft: 4,
    color: COLORS.textPrimary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownMenu: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: 4,
  },
  dropdownItem: {
    padding: 8,
  },
  dropdownItemText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textPrimary,
  },
  orderBookListHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.small,
    marginBottom: SPACING.small / 2,
  },
  orderBookListHeaderText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textSecondary,
    fontWeight: 'bold',
    flex: 1,
  },
  orderBookRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 2,
    paddingHorizontal: SPACING.small,
  },
  orderBookPrice: {
    flex: 1,
    textAlign: 'left',
    fontSize: FONT_SIZES.small,
    fontWeight: '500',
  },
  orderBookAmount: {
    flex: 1,
    textAlign: 'right',
    fontSize: FONT_SIZES.small,
    color: COLORS.textPrimary,
  },

  orderBookFlatListContent: {
    paddingBottom: SPACING.small,
  },
});
