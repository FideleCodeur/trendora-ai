import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/theme';
import Button from '../ui/Button';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = ['Fonctionnalités', 'Score IA', 'Tarifs'];

  return (
    <View
      style={{
        backgroundColor: isScrolled ? `${colors.deepNavy}CC` : 'transparent',
        borderBottomWidth: isScrolled ? 1 : 0,
        borderBottomColor: `${colors.slateGray}33`,
      }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-3 backdrop-blur-lg"
    >
      <View className="flex-row justify-between items-center max-w-6xl mx-auto">
        <Text style={{ color: colors.white }} className="text-2xl font-bold">
          Trendora<span style={{ color: colors.violetElectric }}>AI</span>
        </Text>

        <View className="hidden md:flex-row items-center gap-8">
          {navLinks.map((link) => (
            <TouchableOpacity key={link}>
              <Text style={{ color: colors.slateGray }} className="hover:text-white transition-colors">
                {link}
              </Text>
            </TouchableOpacity>
          ))}
          <Button title="Commencer gratuitement" size="small" />
        </View>

        <TouchableOpacity
          className="md:hidden"
          onPress={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Text style={{ color: colors.white }}>☰</Text>
        </TouchableOpacity>
      </View>

      {isMobileMenuOpen && (
        <View className="md:hidden mt-4 pt-4 border-t border-slate-700">
          {navLinks.map((link) => (
            <TouchableOpacity key={link} className="py-3">
              <Text style={{ color: colors.white }} className="text-center">
                {link}
              </Text>
            </TouchableOpacity>
          ))}
          <View className="mt-4">
            <Button title="Commencer gratuitement" size="medium" />
          </View>
        </View>
      )}
    </View>
  );
};

export default Header;