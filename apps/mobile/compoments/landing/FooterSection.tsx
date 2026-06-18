import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/theme';
import Button from '../ui/Button';

const FooterSection: React.FC = () => {
  const footerLinks = [
    { label: 'Fonctionnalités', href: '#' },
    { label: 'Score IA', href: '#' },
    { label: 'Tarifs', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'CGU', href: '#' },
    { label: 'Politique de confidentialité', href: '#' },
  ];

  return (
    <View style={{ backgroundColor: colors.deepNavy }}>
      <View className="py-20 px-4 border-t border-slate-800">
        <View className="max-w-4xl mx-auto text-center">
          <Text style={{ color: colors.white }} className="text-3xl md:text-4xl font-bold mb-6">
            Prêt à trouver votre <Text style={{ color: colors.violetElectric }}>prochain produit gagnant</Text> ?
          </Text>
          <Text style={{ color: colors.slateGray }} className="text-lg mb-8">
            Rejoignez des centaines d'e-commerçants africains qui utilisent déjà Trendora AI.
          </Text>
          <Button title="Commencer gratuitement" size="large" />
        </View>
      </View>

      <View className="py-8 px-4 border-t border-slate-800">
        <View className="max-w-6xl mx-auto flex-col md:flex-row justify-between items-center gap-4">
          <Text style={{ color: colors.white }} className="text-xl font-bold">
            Trendora<span style={{ color: colors.violetElectric }}>AI</span>
          </Text>

          <View className="flex-row flex-wrap justify-center gap-6">
            {footerLinks.map((link, index) => (
              <TouchableOpacity key={index}>
                <Text style={{ color: colors.slateGray }} className="text-sm hover:text-white transition-colors">
                  {link.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={{ color: colors.slateGray }} className="text-sm">
            © 2025 Trendora AI. Tous droits réservés.
          </Text>
        </View>
      </View>
    </View>
  );
};

export default FooterSection;