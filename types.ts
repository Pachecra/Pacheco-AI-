import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface TrustedBrand {
  name: string;
  logoUrl?: string; // Optional if we use text fallback
}

export interface BenefitProps {
  title: string;
  description: string;
  icon: React.ReactNode;
}