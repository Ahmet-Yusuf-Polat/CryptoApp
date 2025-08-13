import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/theme';
import styles from '../styles/styleAppHeader';

const AppHeader = ({
  title = '',
  leftIcon,
  onLeftPress,
  rightIcons = [],
  showBorder = false,
  containerStyle,
  titleStyle,
  iconColor = COLORS.textPrimary,
}) => {
  const navigation = useNavigation();

  const handleLeftPress = () => {
    if (onLeftPress) return onLeftPress();
    if (navigation && navigation.canGoBack && navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const showLeft = leftIcon !== null;        
  const leftIconName = leftIcon === undefined ? 'arrow-left' : leftIcon;

  return (
    <View style={[styles.headerContainer, showBorder && styles.withBorder, containerStyle]}>
      <View style={styles.sideContainer}>
        {showLeft && (
          <TouchableOpacity onPress={handleLeftPress} style={styles.headerIcon}>
            <Icon name={leftIconName} size={24} color={iconColor} />
          </TouchableOpacity>
        )}
      </View>

      <Text style={[styles.headerTitle, { color: iconColor }, titleStyle]} numberOfLines={1}>
        {title}
      </Text>

      <View style={[styles.sideContainer, styles.rightContainer]}>
        {rightIcons.map((ri, idx) => (
          <TouchableOpacity key={`${ri.name}-${idx}`} onPress={ri.onPress} style={styles.headerIcon}>
            <Icon name={ri.name} size={24} color={iconColor} />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default AppHeader;
