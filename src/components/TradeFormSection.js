import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Dimensions } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, commonStyles } from '../constants/theme';
import SliderComponent from './SliderComponent';

const screenWidth = Dimensions.get('window').width;

const MOCK_CURRENT_BTC_PRICE = 1000;
const AVAILABLE_USDT = 1000;

export default function TradeFormSection() {
  const [orderType, setOrderType] = useState('Limit');
  const [price, setPrice] = useState(MOCK_CURRENT_BTC_PRICE.toFixed(2));
  const [amount, setAmount] = useState('');
  const [sliderValue, setSliderValue] = useState(0);
  const [selectedSide, setSelectedSide] = useState('buy');

  useEffect(() => {
    const usdtAmount = (sliderValue / 100) * AVAILABLE_USDT;
    if (parseFloat(price) > 0) {
      const btcAmount = usdtAmount / parseFloat(price);
      setAmount(btcAmount.toFixed(5));
    } else {
      setAmount('0');
    }
  }, [sliderValue, price]);

  const handleBuyPress = () => {
    console.log('Buy/Sell Pressed!', { price, amount, sliderValue });
  };

  const handlePriceChange = (type) => {
    let currentPrice = parseFloat(price);
    if (isNaN(currentPrice)) currentPrice = MOCK_CURRENT_BTC_PRICE;
    const step = 0.01;
    setPrice((type === 'minus' ? currentPrice - step : currentPrice + step).toFixed(2));
  };

  const handleAmountChange = (type) => {
    let currentAmount = parseFloat(amount);
    if (isNaN(currentAmount)) currentAmount = 0;
    const step = 0.00001;
    setAmount((type === 'minus' ? currentAmount - step : currentAmount + step).toFixed(5));
  };

  return (
    <View style={styles.container}>
      <View style={styles.buySellButtons}>
        <TouchableOpacity
          style={[
            styles.buySellButton,
            selectedSide === 'buy' && styles.selectedButton,
            { borderRadius: BORDER_RADIUS.large, borderRadius: BORDER_RADIUS.large }
          ]}
          onPress={() => setSelectedSide('buy')}
        >
          <Text
            style={[
              styles.buySellButtonText,
              selectedSide === 'buy' && styles.selectedButtonText,
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            Buy
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.buySellButton,
            selectedSide === 'sell' && styles.selectedButton,
            { borderRadius: BORDER_RADIUS.large, borderRadius: BORDER_RADIUS.large }
          ]}
          onPress={() => setSelectedSide('sell')}
        >
          <Text
            style={[
              styles.buySellButtonText,
              selectedSide === 'sell' && styles.selectedButtonText,
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            Sell
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.formGroup}>
        <View style={styles.pickerContainer}>
          <View style={styles.pickerDisplay}>
            <Text
              style={styles.pickerDisplayText}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {orderType}
            </Text>
            <Icon name="chevron-down" size={20} />
          </View>
          <Picker
            selectedValue={orderType}
            onValueChange={setOrderType}
            style={styles.pickerStyle}
            itemStyle={styles.pickerItemStyle}
            dropdownIconColor={COLORS.textPrimary}
          >
            <Picker.Item label="Limit" value="Limit" />
            <Picker.Item label="Market" value="Market" />
            <Picker.Item label="Stop-Limit" value="Stop-Limit" />
          </Picker>
        </View>
        <View style={styles.availableContainer}>
          <Text style={styles.availableText}>Available:</Text>
          <Text
            style={styles.availableValue}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {AVAILABLE_USDT} USDT
          </Text>
        </View>
      </View>
      <View style={styles.inputGroup}>
        <TouchableOpacity style={styles.inputMinusButton} onPress={() => handlePriceChange('minus')}>
          <Text style={styles.inputPlusMinusText}>-</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Price"
          placeholderTextColor={COLORS.textSecondary}
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
          textAlign="center"
        />
        <Text
          style={styles.inputUnit}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          USDT
        </Text>
        <TouchableOpacity style={styles.inputPlusButton} onPress={() => handlePriceChange('plus')}>
          <Text style={styles.inputPlusMinusText}>+</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.inputGroup}>
        <TouchableOpacity style={styles.inputMinusButton} onPress={() => handleAmountChange('minus')}>
          <Text style={styles.inputPlusMinusText}>-</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Amount"
          placeholderTextColor={COLORS.textSecondary}
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
          textAlign="center"
        />
        <Text
          style={styles.inputUnit}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          BTC
        </Text>
        <TouchableOpacity style={styles.inputPlusButton} onPress={() => handleAmountChange('plus')}>
          <Text style={styles.inputPlusMinusText}>+</Text>
        </TouchableOpacity>
      </View>
      <SliderComponent
        sliderValue={sliderValue}
        onValueChange={setSliderValue}
        availableAmount={AVAILABLE_USDT}
        unit="USDT"
      />
      <TouchableOpacity style={styles.submitButton} onPress={handleBuyPress}>
        <Text
          style={styles.submitButtonText}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {selectedSide === 'buy' ? 'Buy BTC' : 'Sell BTC'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 0.48,
    backgroundColor: COLORS.background,
    padding: SPACING.medium,
  },
  buySellButtons: {
    flexDirection: 'row',
    marginBottom: SPACING.medium,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.large,
  },
  buySellButton: {
    flex: 1,
    paddingVertical: SPACING.small,
    alignItems: 'center',
    justifyContent: 'center',
   
    
  },
  selectedButton: {
    backgroundColor: COLORS.primary,
  },
  buySellButtonText: {
    fontWeight: 'bold',
    fontSize: FONT_SIZES.medium,
    textAlign: 'center',
  },
  selectedButtonText: {
    color: COLORS.surface,
  },
  formGroup: {
    marginBottom: SPACING.medium,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: BORDER_RADIUS.large,
    height: 40,
    justifyContent: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  pickerDisplay: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.small,
    backgroundColor: COLORS.surface,
    zIndex: 1,
  },
  pickerDisplayText: {
    fontWeight: 'bold',
    fontSize: FONT_SIZES.medium,
    color: COLORS.textPrimary,
    flexShrink: 1,
  },
  pickerStyle: {
    height: 40,
    width: '100%',
    color: 'transparent',
    opacity: 0,
    position: 'absolute',
    zIndex: 2,
  },
  availableContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginTop: SPACING.small,
  },
  availableText: {
    fontSize: FONT_SIZES.small,
    color: COLORS.textSecondary,
  },
  availableValue: {
    fontSize: FONT_SIZES.medium,
    color: COLORS.textPrimary,
    fontWeight: 'bold',
    marginTop: SPACING.small / 4,
  },
  inputGroup: {
    backgroundColor: COLORS.surface,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.divider,
    marginBottom: SPACING.medium,
    height: 40,
    borderRadius: BORDER_RADIUS.large,
  },
  inputMinusButton: {
    paddingHorizontal: SPACING.small,
    height: '100%',
    backgroundColor: COLORS.surface,
    ...commonStyles.centered,
    borderTopLeftRadius: BORDER_RADIUS.large,
    borderBottomLeftRadius: BORDER_RADIUS.large,
  },
  inputPlusButton: {
    paddingHorizontal: SPACING.small,
    height: '100%',
    backgroundColor: COLORS.surface,
    ...commonStyles.centered,
    borderTopRightRadius: BORDER_RADIUS.large,
    borderBottomRightRadius: BORDER_RADIUS.large,
  },
  inputPlusMinusText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: 'bold',
  },
  input: {
    flex: 1,
    paddingHorizontal: 1,
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.small,
    textAlign: 'center',
  },
  inputUnit: {
    paddingHorizontal: SPACING.small,
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.small,
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.medium,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: SPACING.medium,
    height: 50
  },
  submitButtonText: {
    color: COLORS.surface,
    fontSize: FONT_SIZES.large,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});