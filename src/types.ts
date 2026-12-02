export type ScreenStep =
  | 'checkout'
  | 'authorisation'
  | 'confirmation'
  | 'tracking'
  | 'payment_complete';

export type PaymentMethod = 'prepaid' | 'cod' | 'pay_after_delivery';

export type UpiAppId = 'gpay' | 'phonepe' | 'paytm';

export type OrderOutcome = 'active' | 'cancelled' | 'delivery_unsuccessful';

export interface CustomerDetails {
  fullName: string;
  mobile: string;
  email: string;
  houseNo: string;
  street: string;
  city: string;
  state: string;
  pinCode: string;
}

export interface DeliveryStageInfo {
  id: number;
  key: string;
  label: string;
  timestamp: string;
  description: string;
}
