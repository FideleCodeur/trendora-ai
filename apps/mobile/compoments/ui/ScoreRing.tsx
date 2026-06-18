import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  duration?: number;
}

const ScoreRing: React.FC<ScoreRingProps> = ({
  score,
  size = 120,
  strokeWidth = 12,
  duration = 1400,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  const animatedValue = useRef(new Animated.Value(0)).current;
  const finalStrokeDashoffset = circumference - (score / 100) * circumference;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: finalStrokeDashoffset,
      duration,
      useNativeDriver: true,
    }).start();
  }, [finalStrokeDashoffset, duration, animatedValue]);

  const strokeDasharray = circumference;

  return (
    <View className="items-center justify-center">
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#2D3748"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#7C3AED"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={animatedValue}
          fill="none"
        />
      </Svg>
      <View className="absolute items-center justify-center">
        <Text className="text-4xl font-bold text-white">
          {score}
        </Text>
        <Text className="text-xs text-slate-400 uppercase tracking-wider">Score IA</Text>
      </View>
    </View>
  );
};

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default ScoreRing;