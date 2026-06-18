import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import { colors } from '../../theme/theme';
import Button from '../ui/Button';
import ScoreRing from '../ui/ScoreRing';

const HeroSection: React.FC = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const stats = [
    { value: '+12k', label: 'Produits analysés' },
    { value: '8', label: 'Pays' },
    { value: '94%', label: 'Précision IA' },
  ];

  return (
    <View
      style={{ backgroundColor: colors.deepNavy }}
      className="min-h-screen pt-24 pb-16 px-4"
    >
      <View className="max-w-6xl mx-auto flex-1 justify-center">
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY }],
          }}
          className="flex-col md:flex-row items-center gap-12"
        >
          <View className="flex-1">
            <Text className="text-4xl md:text-6xl font-bold leading-tight mb-4">
              <Text style={{ color: colors.white }}>Trouvez les produits </Text>
              <Text style={{ color: colors.violetElectric }}>gagnants</Text>
              <Text style={{ color: colors.white }}> avant vos concurrents</Text>
            </Text>

            <Text style={{ color: colors.slateGray }} className="text-lg md:text-xl mb-8 leading-relaxed">
              Trendora AI analyse en temps réel Facebook, TikTok, et AliExpress pour
              vous révéler les produits à fort potentiel pour le marché africain.
            </Text>

            <View className="flex-row flex-wrap gap-4 mb-8">
              <Button title="Démarrer gratuitement" size="large" />
              <Button title="Voir comment ça marche" variant="outline" size="large" />
            </View>

            <View className="flex-row gap-8">
              {stats.map((stat, index) => (
                <View key={index}>
                  <Text style={{ color: colors.white }} className="text-2xl font-bold">
                    {stat.value}
                  </Text>
                  <Text style={{ color: colors.slateGray }} className="text-sm">
                    {stat.label}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          <View className="flex-1 items-center justify-center">
            <View className="bg-slate-800/30 p-8 rounded-2xl border border-slate-700">
              <ScoreRing score={87} size={180} />
              <Text style={{ color: colors.slateGray }} className="text-center mt-4 text-sm">
                Score IA en temps réel
              </Text>
            </View>
          </View>
        </Animated.View>
      </View>
    </View>
  );
};

export default HeroSection;