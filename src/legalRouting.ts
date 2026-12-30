export type PublicPage = 'event-registry' | 'save-for-later' | 'family-gift-lists' | 'privacy' | 'terms' | 'support' | 'account-deletion' | 'press' | 'safety' | 'birthday-wishlist' | 'holiday-wishlist' | 'wedding-registry' | 'baby-shower-registry'

export function legalRoute(pathname: string): PublicPage | null {
  const route = pathname.replace(/\/+$/, '') || '/'
  if (route === '/privacy') return 'privacy'
  if (route === '/terms') return 'terms'
  if (route === '/support') return 'support'
  if (route === '/account-deletion') return 'account-deletion'
  if (route === '/press') return 'press'
  if (route === '/safety') return 'safety'
  if (route === '/birthday-wishlist') return 'birthday-wishlist'
  if (route === '/holiday-wishlist') return 'holiday-wishlist'
  if (route === '/wedding-registry') return 'wedding-registry'
  if (route === '/baby-shower-registry') return 'baby-shower-registry'
  if (route === '/family-gift-lists') return 'family-gift-lists'
  if (route === '/save-for-later') return 'save-for-later'
  if (route === '/event-registry') return 'event-registry'
  return null
}
