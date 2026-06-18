import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../theme/theme';

const ProblemSection: React.FC = () => {
  const problems = [
    { icon: '🤔', title: 'Pas d\'idée produit', description: 'Vous ne savez pas quoi vendre pour générer des ventes.' },
    { icon: '⏰', title: 'Perte de temps massive', description: 'Des heures perdues à chercher des produits sans résultat.' },
    { icon: '💸', title: 'Investissements perdus', description: 'Vous lancez des produits qui ne se vendent pas.' },
    { icon: '🌍', title: 'Outils inadaptés à l\'Afrique', description: 'Les outils existants ignorent les réalités africaines.' },
    { icon: '📊', title: 'Analyse concurrentielle nulle', description: 'Vous ne savez pas ce que font vos concurrents.' },
    { icon: '🚚', title: 'Logistique non anticipée', description: 'Vous découvrez trop tard les problèmes de livraison.' },
  ];

  return (
    <View style={{ backgroundColor: colors.deepNavy }} className="py-20 px-4">
      <View className="max-w-6xl mx-auto">
        <Text style={{ color: colors.violetElectric }} className="text-sm font-semibold uppercase tracking-wider text-center mb-2">
          Le Problème
        </Text>
        <Text style={{ color: colors.white }} className="text-3xl md:text-4xl font-bold text-center mb-12">
          Pourquoi les e-commerçants africains <Text style={{ color: colors.amber }}>échouent</Text>
        </Text>

        <View className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <View
              key={index}
              className="bg-slate-800/30 p-6 rounded-xl border border-slate-700 hover:border-violet-500 transition-colors"
            >
              <Text className="text-4xl mb-4">{problem.icon}</Text>
              <Text style={{ color: colors.white }} className="text-lg font-semibold mb-2">
                {problem.title}
              </Text>
              <Text style={{ color: colors.slateGray }} className="text-sm leading-relaxed">
                {problem.description}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default ProblemSection;