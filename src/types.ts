export interface OrderInfo {
  orderId: string;
  customerEmail: string;
  customerName: string;
  purchaseDate: string;
  productName: string;
  licenseTier: string;
  amountPaid: string;
  paymentMethod: string;
  status: 'processing' | 'generating_license' | 'delivered';
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'delivery' | 'setup' | 'broker' | 'license';
}

export interface RiskCalculationResult {
  recommendedLotSize: number;
  maxRiskAmount: number;
  stopLossPips: number;
  monthlyDrawdownLimit: string;
}
