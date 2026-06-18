import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { colors } from '../../theme/theme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  secureTextEntry,
  className = '',
  ...props
}) => {
  const [isSecure, setIsSecure] = useState(secureTextEntry || false);

  return (
    <View className="mb-4">
      {label && (
        <Text style={{ color: colors.white }} className="text-sm font-medium mb-1.5">
          {label}
        </Text>
      )}
      <View
        style={{
          borderColor: error ? '#EF4444' : `${colors.slateGray}33`,
          backgroundColor: `${colors.slateGray}10`,
        }}
        className="flex-row items-center px-4 py-3 rounded-xl border"
      >
        {leftIcon && <View className="mr-3">{leftIcon}</View>}
        <TextInput
          style={{ color: colors.white, flex: 1 }}
          placeholderTextColor={colors.slateGray}
          secureTextEntry={isSecure}
          className="text-base"
          {...props}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setIsSecure(!isSecure)}>
            <Text style={{ color: colors.slateGray }}>
              {isSecure ? '👁️' : '👁️‍🗨️'}
            </Text>
          </TouchableOpacity>
        )}
        {rightIcon && <View className="ml-3">{rightIcon}</View>}
      </View>
      {error && (
        <Text style={{ color: '#EF4444' }} className="text-sm mt-1">
          {error}
        </Text>
      )}
    </View>
  );
};

export default Input;