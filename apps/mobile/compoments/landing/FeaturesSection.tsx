import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../theme/theme';
import Badge from '../ui/Badge';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: '📊',
      title: 'Dashboard tendances temps réel',
      description: 'Visualisez en direct les produits qui explosent sur les réseaux sociaux.',
      badges: [],
    },
    {
      icon: '🎯',
      title: 'Score IA multicritères sur 100',
      description: '7 critères pondérés pour évaluer le potentiel de vente de chaque produit.',
      badges: ['Exclusif Afrique'],
    },
    {
      icon: '🌍',
      title: 'Filtrage par pays africain',
      description: 'Adaptez vos recherches aux spécificités de chaque marché local.',
      badges: ['Exclusif Afrique'],
    },
    {
      icon: '🔔',
      title: 'Alertes automatiques',
      description: 'Soyez notifié dès qu\'un produit montre un pic de popularité.',
      badges: [],
    },
    {
      icon: '🤖',
      title: 'Assistant IA intégré',
      description: 'Discutez avec notre IA pour obtenir des recommandations personnalisées.',
      badges: ['Premium'],
    },
    {
      icon: '🎬',
      title: 'Générateur de scripts UGC',
      description: 'Créez des scripts publicitaires prêts à l\'emploi en un clic.',
      badges: ['Premium'],
    },
  ];

  return (
    <View style={{ backgroundColor: colors.deepNavy }} className="py-20 px-4">
      <View className="max-w-6xl mx-auto">
        <Text style={{ color: colors.violetElectric }} className="text-sm font-semibold uppercase tracking-wider text-center mb-2">
          Fonctionnalités
        </Text>
        <Text style={{ color: colors.white }} className="text-3xl md:text-4xl font-bold text-center mb-4">
          Tout ce dont vous avez besoin pour <Text style={{ color: colors.violetElectric }}>réussir</Text>
        </Text>
        <Text style={{ color: colors.slateGray }} className="text-center text-lg mb-12 max-w-2xl mx-auto">
          Des outils conçus spécifiquement pour les e-commerçants africains
        </Text>

        <View className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <View
              key={index}
              className="bg-slate-800/30 p-6 rounded-xl border border-slate-700 hover:border-violet-500 transition-colors"
            >
              <Text className="text-3xl mb-3">{feature.icon}</Text>
              <Text style={{ color: colors.white }} className="text-lg font-semibold mb-2">
                {feature.title}
              </Text>
              <Text style={{ color: colors.slateGray }} className="text-sm leading-relaxed mb-3">
                {feature.description}
              </Text>
              <View className="flex-row gap-2 flex-wrap">
                {feature.badges.map((badge, i) => (
                  <Badge
                    key={i}
                    label={badge}
                    variant={badge === 'Premium' ? 'premium' : 'africa'}
                  />
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default FeaturesSection;