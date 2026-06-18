import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../theme/theme';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'premium' | 'africa';
}

const Badge: React.FC<BadgeProps> = ({ label, variant = 'default' }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'premium':
        return { backgroundColor: colors.amber, textColor: colors.white };
      case 'africa':
        return { backgroundColor: '#10B981', textColor: colors.white };
      default:
        return { backgroundColor: colors.violetElectric, textColor: colors.white };
    }
  };

  const { backgroundColor, textColor } = getVariantStyles();

  return (
    <View
      style={{ backgroundColor }}
      className="px-3 py-1 rounded-full self-start"
    >
      <Text style={{ color: textColor }} className="text-xs font-semibold uppercase">
        {label}
      </Text>
    </View>
  );
};

export default Badge;