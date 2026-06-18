import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import { colors } from '../../theme/theme';

const ScoreSection: React.FC = () => {
  const scoreAnimations = useRef(
    [80, 95, 88, 72, 92, 82, 78].map(() => new Animated.Value(0))
  ).current;

  const criteria = [
    { label: 'Potentiel de vente', weight: '20%', value: 80 },
    { label: 'Viralité', weight: '20%', value: 95 },
    { label: 'Marge bénéficiaire', weight: '15%', value: 88 },
    { label: 'Niveau de concurrence', weight: '15%', value: 72 },
    { label: 'Adaptation géographique', weight: '15%', value: 92 },
    { label: 'Facilité logistique', weight: '10%', value: 82 },
    { label: 'Durée de vie', weight: '5%', value: 78 },
  ];

  useEffect(() => {
    const animations = scoreAnimations.map((anim, index) => {
      return Animated.timing(anim, {
        toValue: criteria[index].value,
        duration: 1500,
        delay: 200 * index,
        useNativeDriver: false,
      });
    });

    Animated.stagger(150, animations).start();
  }, []);

  return (
    <View style={{ backgroundColor: colors.deepNavy }} className="py-20 px-4">
      <View className="max-w-6xl mx-auto">
        <Text style={{ color: colors.violetElectric }} className="text-sm font-semibold uppercase tracking-wider text-center mb-2">
          Système de Score IA
        </Text>
        <Text style={{ color: colors.white }} className="text-3xl md:text-4xl font-bold text-center mb-12">
          Comment nous <Text style={{ color: colors.amber }}>évaluons</Text> les produits
        </Text>

        <View className="flex-col md:flex-row gap-12 items-center">
          <View className="flex-1 w-full">
            {criteria.map((criterion, index) => (
              <View key={index} className="mb-4">
                <View className="flex-row justify-between mb-1">
                  <Text style={{ color: colors.slateGray }} className="text-sm">
                    {criterion.label}
                  </Text>
                  <Text style={{ color: colors.white }} className="text-sm font-semibold">
                    {criterion.value}%
                  </Text>
                </View>
                <View className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <Animated.View
                    style={{
                      width: scoreAnimations[index].interpolate({
                        inputRange: [0, 100],
                        outputRange: ['0%', '100%'],
                      }),
                      backgroundColor: colors.violetElectric,
                    }}
                    className="h-full rounded-full"
                  />
                </View>
                <Text style={{ color: colors.slateGray }} className="text-xs mt-1 text-right">
                  Poids: {criterion.weight}
                </Text>
              </View>
            ))}
          </View>

          <View className="flex-1 items-center justify-center">
            <View className="bg-slate-800/30 p-8 rounded-2xl border border-slate-700 text-center max-w-sm">
              <Text className="text-6xl font-bold" style={{ color: colors.violetElectric }}>
                87
              </Text>
              <Text style={{ color: colors.white }} className="text-xl font-semibold mt-2">
                / 100
              </Text>
              <Text style={{ color: colors.slateGray }} className="text-sm mt-2">
                Score IA Global
              </Text>
              <View className="mt-4 pt-4 border-t border-slate-700">
                <Text style={{ color: colors.amber }} className="font-semibold">
                  🚀 Produit Gagnant
                </Text>
                <Text style={{ color: colors.slateGray }} className="text-sm mt-1">
                  Score supérieur à 75/100
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ScoreSection;