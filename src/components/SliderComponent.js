import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import Slider from '@react-native-community/slider';
import { SLIDER_CONSTANTS, SLIDER_STYLES } from '../constants/slider';
import { COLORS } from '../constants/theme';

const TRACK_HEIGHT = 12;
const THUMB_SIZE = Platform.OS === 'ios' ? 28 : 20; 
const DOT_SIZE = 6;
const DOT_V_ADJUST = Platform.select({ ios: 1, android: 1, default: 1 }); 
const MARK_RATIOS = [0.25, 0.5, 0.75];

const SliderComponent = ({ sliderValue, onValueChange, availableAmount, unit }) => {
  const [trackWidth, setTrackWidth] = useState(0);

  const percentageValue = Math.round(sliderValue);
  const calculatedAmount = (sliderValue / 100) * availableAmount;
  const progressRightWidth = useMemo(() => {
    if (!trackWidth) return 0;
    const min = SLIDER_CONSTANTS.MIN_VALUE;
    const max = SLIDER_CONSTANTS.MAX_VALUE;
    const ratioRaw = (sliderValue - min) / (max - min);
    const ratio = Math.max(0, Math.min(1, ratioRaw));
    const effectiveWidth = Math.max(0, trackWidth - THUMB_SIZE); 
    return effectiveWidth * ratio + THUMB_SIZE / 2; 
  }, [sliderValue, trackWidth]);


  const markerLeft = (ratio) => {
    const effectiveWidth = Math.max(0, trackWidth - THUMB_SIZE);
    const center = effectiveWidth * ratio + THUMB_SIZE / 2;
    return center - DOT_SIZE / 2;
  };

  return (
    <View style={SLIDER_STYLES.container}>
      <Text style={SLIDER_STYLES.percentageText}>{percentageValue}%</Text>

      <View
        style={[styles.taperWrapper, SLIDER_STYLES.slider]}
        onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
      >
      
        <View
          pointerEvents="none"
          style={[
            styles.triangleBase,
            {
              borderTopWidth: TRACK_HEIGHT / 2,
              borderBottomWidth: TRACK_HEIGHT / 2,
              borderRightWidth: trackWidth,
              borderRightColor: COLORS.divider,
            },
          ]}
        />
        <View
          pointerEvents="none"
          style={[
            styles.triangleProgress,
            {
              borderTopWidth: TRACK_HEIGHT / 2,
              borderBottomWidth: TRACK_HEIGHT / 2,
              borderRightWidth: progressRightWidth,
              borderRightColor: COLORS.primary,
            },
          ]}
        />
        {trackWidth > 0 &&
          MARK_RATIOS.map((r) => (
            <View
              key={r}
              pointerEvents="none"
              style={[
                styles.dotMark,
                {
                  left: markerLeft(r),
                  top: '50%',
                  transform: [{ translateY: (-DOT_SIZE / 2) + DOT_V_ADJUST }],
                },
              ]}
            />
          ))}

        <Slider
          style={StyleSheet.absoluteFill}
          minimumValue={SLIDER_CONSTANTS.MIN_VALUE}
          maximumValue={SLIDER_CONSTANTS.MAX_VALUE}
          step={SLIDER_CONSTANTS.STEP}
          value={sliderValue}
          onValueChange={onValueChange}
          minimumTrackTintColor="transparent"
          maximumTrackTintColor="transparent"
          thumbTintColor={COLORS.primary}
        />
      </View>

      <View style={SLIDER_STYLES.valueContainer}>
        <Text style={SLIDER_STYLES.valueText} numberOfLines={1} adjustsFontSizeToFit>
          {calculatedAmount.toFixed(2)} {unit}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  taperWrapper: {
    position: 'relative',
    height: TRACK_HEIGHT,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  triangleBase: {
    position: 'absolute',
    left: 0,
    width: 0,
    height: 0,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftWidth: 0,
    borderLeftColor: 'transparent',
  },
  triangleProgress: {
    position: 'absolute',
    left: 0,
    width: 0,
    height: 0,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftWidth: 0,
    borderLeftColor: 'transparent',
  },
  dotMark: {
    position: 'absolute',
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.25)',
  },
});

export default SliderComponent;
