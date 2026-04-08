export const StripeCards = {
  // Successful payments
  VISA_SUCCESS: '4242 4242 4242 4242',
  MASTERCARD_SUCCESS: '5555 5555 5555 4444',
  AMEX_SUCCESS: '3782 8224 6310 005',
  
  // Declined payments
  GENERIC_DECLINE: '4000 0000 0000 0002',
  INSUFFICIENT_FUNDS: '4000 0000 0000 9995',
  EXPIRED_CARD: '4000 0000 0000 0069',
  INCORRECT_CVC: '4000 0000 0000 0127',
  INVALID_CARD_NUMBER: '4242 4242 4242 4241',
  
  // 3D Secure
  THREE_DS_REQUIRED: '4000 0000 0000 3220',
} as const;

// Expiry dates
export const FUTURE_EXPIRY = '12/34';
export const PAST_EXPIRY = '01/20';

export const DEFAULT_CVV = '123';
export const DEFAULT_POSTAL = '12345';

export type StripeCardKey = keyof typeof StripeCards;

// Expected error messages
export const ErrorMessages = {
  CARD_DECLINED: 'Your card was declined.',
  CARD_INSUFFICIENT_FUNDS: 'Your card has insufficient funds. Try a different card.',
  CARD_INVALID_NUMBER: 'Your card number is invalid.',
  CARD_EXPIRED: 'Your card has expired.',
  CVC_INCORRECT: "Your card's security code is incorrect.",
} as const;