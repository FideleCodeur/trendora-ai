import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../theme/theme';
import Button from '../ui/Button';

const PricingSection: React.FC = () => {
  const plans = [
    {
      name: 'Gratuit',
      price: '0',
      currency: 'FCFA',
      period: '/mois',
      target: 'Découverte',
      features: [
        '5 produits tendances/jour',
        'Score IA simplifié',
        '3 pays disponibles',
        'Fiche produit basique',
      ],
      cta: 'Commencer gratuitement',
      featured: false,
    },
    {
      name: 'Standard',
      price: '12 500',
      currency: 'FCFA',
      period: '/mois',
      target: 'E-commerçants actifs',
      features: [
        'Produits illimités',
        'Score IA complet (7 critères)',
        'Tous les pays',
        'Historique 30 jours',
        'Alertes email + push',
        'Calculateur de bénéfices',
        'Fournisseurs vérifiés',
      ],
      cta: 'Choisir Standard',
      featured: true,
    },
    {
      name: 'Premium',
      price: '27 500',
      currency: 'FCFA',
      period: '/mois',
      target: 'Vendeurs avancés + agences',
      features: [
        'Tout le Standard',
        'Assistant IA conversationnel',
        'Générateur de scripts UGC',
        'Analyse publicités concurrentes',
        'Recommandations de prix',
        'Rapports hebdomadaires',
        'Support prioritaire WhatsApp',
      ],
      cta: 'Choisir Premium',
      featured: false,
    },
  ];

  return (
    <View style={{ backgroundColor: colors.deepNavy }} className="py-20 px-4">
      <View className="max-w-6xl mx-auto">
        <Text style={{ color: colors.violetElectric }} className="text-sm font-semibold uppercase tracking-wider text-center mb-2">
          Tarifs
        </Text>
        <Text style={{ color: colors.white }} className="text-3xl md:text-4xl font-bold text-center mb-4">
          Un plan pour <Text style={{ color: colors.amber }}>chaque besoin</Text>
        </Text>
        <Text style={{ color: colors.slateGray }} className="text-center text-lg mb-12 max-w-2xl mx-auto">
          Commencez gratuitement et passez à un plan payant quand vous êtes prêt
        </Text>

        <View className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <View
              key={index}
              style={{
                backgroundColor: plan.featured ? `${colors.violetElectric}15` : `${colors.slateGray}10`,
                borderColor: plan.featured ? colors.violetElectric : colors.slateGray,
              }}
              className={`p-8 rounded-2xl border ${plan.featured ? 'border-violet-500' : 'border-slate-700'} relative`}
            >
              {plan.featured && (
                <View className="absolute -top-3 left-1/2 -translate-x-1/2 bg-violet-500 px-4 py-1 rounded-full">
                  <Text style={{ color: colors.white }} className="text-xs font-semibold">
                    ⭐ Recommandé
                  </Text>
                </View>
              )}

              <Text style={{ color: colors.white }} className="text-xl font-semibold">
                {plan.name}
              </Text>
              <Text style={{ color: colors.slateGray }} className="text-sm mt-1">
                {plan.target}
              </Text>

              <View className="mt-4 mb-6">
                <Text style={{ color: colors.white }} className="text-3xl font-bold">
                  {plan.price}
                  <Text style={{ color: colors.slateGray }} className="text-base font-normal">
                    {' '}{plan.currency}
                  </Text>
                </Text>
                <Text style={{ color: colors.slateGray }} className="text-sm">
                  {plan.period}
                </Text>
              </View>

              <View className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <View key={i} className="flex-row items-start gap-2">
                    <Text className="text-violet-500">✓</Text>
                    <Text style={{ color: colors.slateGray }} className="text-sm flex-1">
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>

              <Button
                title={plan.cta}
                variant={plan.featured ? 'primary' : 'outline'}
                size="medium"
              />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default PricingSection;