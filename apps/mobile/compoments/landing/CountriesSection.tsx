import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../theme/theme';

const CountriesSection: React.FC = () => {
  const countries = [
    { code: 'BJ', name: 'Bénin' },
    { code: 'CI', name: 'Côte d\'Ivoire' },
    { code: 'SN', name: 'Sénégal' },
    { code: 'CM', name: 'Cameroun' },
    { code: 'ML', name: 'Mali' },
    { code: 'BF', name: 'Burkina Faso' },
    { code: 'FR', name: 'France' },
    { code: 'CA', name: 'Canada' },
  ];

  const countryFlags: Record<string, string> = {
    BJ: '🇧🇯',
    CI: '🇨🇮',
    SN: '🇸🇳',
    CM: '🇨🇲',
    ML: '🇲🇱',
    BF: '🇧🇫',
    FR: '🇫🇷',
    CA: '🇨🇦',
  };

  return (
    <View style={{ backgroundColor: colors.deepNavy }} className="py-20 px-4">
      <View className="max-w-6xl mx-auto">
        <Text style={{ color: colors.violetElectric }} className="text-sm font-semibold uppercase tracking-wider text-center mb-2">
          Couverture Géographique
        </Text>
        <Text style={{ color: colors.white }} className="text-3xl md:text-4xl font-bold text-center mb-4">
          Déjà présent dans <Text style={{ color: colors.amber }}>8 pays</Text>
        </Text>
        <Text style={{ color: colors.slateGray }} className="text-center text-lg mb-12 max-w-2xl mx-auto">
          Des données adaptées à chaque marché local
        </Text>

        <View className="flex-row flex-wrap justify-center gap-3">
          {countries.map((country) => (
            <View
              key={country.code}
              className="bg-slate-800/30 px-4 py-3 rounded-full border border-slate-700 flex-row items-center gap-2"
            >
              <Text className="text-lg">{countryFlags[country.code]}</Text>
              <Text style={{ color: colors.white }} className="font-medium">
                {country.name}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default CountriesSection;