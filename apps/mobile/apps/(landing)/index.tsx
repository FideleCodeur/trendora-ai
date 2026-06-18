import React from 'react';
import { ScrollView, View } from 'react-native';
import Header from '../../components/landing/Header';
import HeroSection from '../../components/landing/HeroSection';
import ProblemSection from '../../components/landing/ProblemSection';
import FeaturesSection from '../../components/landing/FeaturesSection';
import ScoreSection from '../../components/landing/ScoreSection';
import CountriesSection from '../../components/landing/CountriesSection';
import PricingSection from '../../components/landing/PricingSection';
import FooterSection from '../../components/landing/FooterSection';

export default function LandingPage() {
  return (
    <View className="flex-1">
      <Header />
      <ScrollView showsVerticalScrollIndicator={false}>
        <HeroSection />
        <ProblemSection />
        <FeaturesSection />
        <ScoreSection />
        <CountriesSection />
        <PricingSection />
        <FooterSection />
      </ScrollView>
    </View>
  );
}