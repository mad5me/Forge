export function getStripeCheckoutConfig() {
  return {
    mode: 'subscription',
    products: [
      'advanced-studio-effects',
      'custom-profile-domains',
      'private-collab-rooms',
      'asset-marketplace',
      'ai-assistance-tools'
    ]
  };
}
