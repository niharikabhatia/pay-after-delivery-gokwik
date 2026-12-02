import { CustomerDetails, DeliveryStageInfo, UpiAppId } from '../types';

export const PRODUCT_IMAGE_PATH = '/src/assets/images/linen_coord_beige_1796208764098.jpg';
export const PARCEL_IMAGE_PATH = '/src/assets/images/delivery_parcel_studio_1796208764275.jpg';

export const DEFAULT_CUSTOMER: CustomerDetails = {
  fullName: 'Pooja Yadav',
  mobile: '9876543210',
  email: 'pooja@example.com',
  houseNo: '402, Sapphire Heights',
  street: 'Vijay Nagar',
  city: 'Indore',
  state: 'Madhya Pradesh',
  pinCode: '452010',
};

export const DEMO_ORDER = {
  orderId: 'AVA28491',
  merchant: 'AVA STUDIO',
  merchantSubtitle: 'Contemporary everyday fashion.',
  productName: 'Everyday Linen Co-ord Set',
  size: 'M',
  colour: 'Beige',
  quantity: 1,
  price: 1499,
  shipping: 0,
  total: 1499,
  expectedDelivery: '3 December 2026',
  paymentReference: 'DEMO847291',
};

export const DELIVERY_STAGES: DeliveryStageInfo[] = [
  {
    id: 0,
    key: 'placed',
    label: 'Order Placed',
    timestamp: '2 Dec, 10:14 AM',
    description: 'Order received with UPI Pay After Delivery mandate.',
  },
  {
    id: 1,
    key: 'confirmed',
    label: 'Confirmed',
    timestamp: '2 Dec, 10:16 AM',
    description: 'AVA STUDIO confirmed inventory. ₹0 deducted.',
  },
  {
    id: 2,
    key: 'packed',
    label: 'Packed',
    timestamp: '2 Dec, 02:40 PM',
    description: 'Quality checked and sealed at Mumbai studio.',
  },
  {
    id: 3,
    key: 'shipped',
    label: 'Shipped',
    timestamp: '2 Dec, 07:15 PM',
    description: 'Dispatched via express air courier to Indore hub.',
  },
  {
    id: 4,
    key: 'out_for_delivery',
    label: 'Out for Delivery',
    timestamp: '3 Dec, 09:30 AM',
    description: 'Courier partner is on the way to Vijay Nagar.',
  },
  {
    id: 5,
    key: 'delivered',
    label: 'Delivered',
    timestamp: '3 Dec, 01:12 PM',
    description: 'Handed over to recipient. Ready for payment.',
  },
];

export const UPI_APPS: Array<{
  id: UpiAppId;
  name: string;
  handle: string;
  accentBg: string;
  accentText: string;
}> = [
  {
    id: 'gpay',
    name: 'Google Pay',
    handle: 'pooja.yadav@okaxis',
    accentBg: 'bg-[#EFF5FA]',
    accentText: 'text-[#004B8D]',
  },
  {
    id: 'phonepe',
    name: 'PhonePe',
    handle: '9876543210@ybl',
    accentBg: 'bg-[#F4F2FA]',
    accentText: 'text-[#4B2882]',
  },
  {
    id: 'paytm',
    name: 'Paytm',
    handle: '9876543210@ptsbi',
    accentBg: 'bg-[#EFF7FC]',
    accentText: 'text-[#004B8D]',
  },
];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
