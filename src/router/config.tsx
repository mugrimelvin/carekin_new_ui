import { lazy, Suspense } from 'react';
import { RouteObject } from 'react-router-dom';
import LoadingSpinner from '../components/base/LoadingSpinner';
import ErrorBoundary from '../components/ErrorBoundary';

// Lazy loaded components with error handling
const HomePage = lazy(() => import('../pages/home/page').catch(() => import('../pages/NotFound')));
const CommunityPage = lazy(() => import('../pages/community/page').catch(() => import('../pages/NotFound')));
const CreatePostPage = lazy(() => import('../pages/create-post/page').catch(() => import('../pages/NotFound')));
const MessagesPage = lazy(() => import('../pages/messages/page').catch(() => import('../pages/NotFound')));
const ChatPage = lazy(() => import('../pages/chat/page').catch(() => import('../pages/NotFound')));
const ProfilePage = lazy(() => import('../pages/profile/page').catch(() => import('../pages/NotFound')));
const SettingsPage = lazy(() => import('../pages/settings/page').catch(() => import('../pages/NotFound')));
const NotificationsPage = lazy(() => import('../pages/notifications/page').catch(() => import('../pages/NotFound')));
const MarketplacePage = lazy(() => import('../pages/marketplace/page').catch(() => import('../pages/NotFound')));
const MarketplaceNotificationsPage = lazy(() => import('../pages/marketplace-notifications/page').catch(() => import('../pages/NotFound')));
const MarketplaceProductDetailPage = lazy(() => import('../pages/marketplace-product-detail/page').catch(() => import('../pages/NotFound')));
const MarketplaceVendorProductPage = lazy(() => import('../pages/marketplace-vendor-product/page').catch(() => import('../pages/NotFound')));
const MarketplaceCreateListingPage = lazy(() => import('../pages/marketplace-create-listing/page').catch(() => import('../pages/NotFound')));
const MarketplaceSearchPage = lazy(() => import('../pages/marketplace-search/page').catch(() => import('../pages/NotFound')));
const MarketplaceOrdersPage = lazy(() => import('../pages/marketplace-orders/page').catch(() => import('../pages/NotFound')));
const CartPage = lazy(() => import('../pages/cart/page').catch(() => import('../pages/NotFound')));
const CheckoutPage = lazy(() => import('../pages/checkout/page').catch(() => import('../pages/NotFound')));
const CheckoutPaymentPage = lazy(() => import('../pages/checkout-payment/page').catch(() => import('../pages/NotFound')));
const OrderConfirmationPage = lazy(() => import('../pages/order-confirmation/page').catch(() => import('../pages/NotFound')));
const OrderTrackingPage = lazy(() => import('../pages/order-tracking/page').catch(() => import('../pages/NotFound')));
const HCPProfilePage = lazy(() => import('../pages/hcp-profile/page').catch(() => import('../pages/NotFound')));
const ResourceReaderPage = lazy(() => import('../pages/resource-reader/page').catch(() => import('../pages/NotFound')));
const AppointmentsPage = lazy(() => import('../pages/appointments/page').catch(() => import('../pages/NotFound')));
const AppointmentDetailPage = lazy(() => import('../pages/appointments/detail/page').catch(() => import('../pages/NotFound')));
const NewAppointmentPage = lazy(() => import('../pages/appointments/new/page').catch(() => import('../pages/NotFound')));
const MyTrackerPage = lazy(() => import('../pages/mytracker/page').catch(() => import('../pages/NotFound')));
const JournalPage = lazy(() => import('../pages/journal/page').catch(() => import('../pages/NotFound')));
const JournalLibraryPage = lazy(() => import('../pages/journal-library/page').catch(() => import('../pages/NotFound')));
const JournalEntryPage = lazy(() => import('../pages/journal-entry/page').catch(() => import('../pages/NotFound')));
const JournalEntryDetailPage = lazy(() => import('../pages/journal-entry-detail/page').catch(() => import('../pages/NotFound')));
const NotFoundPage = lazy(() => import('../pages/NotFound'));
const InsightsPage = lazy(() => import('../pages/insights/page').catch(() => import('../pages/NotFound')));
const InsightsSettingsPage = lazy(() => import('../pages/insights-settings/page').catch(() => import('../pages/NotFound')));
const WeeklyDigestPage = lazy(() => import('../pages/weekly-digest/page').catch(() => import('../pages/NotFound')));
const SymptomTrackerPage = lazy(() => import('../pages/symptom-tracker/page').catch(() => import('../pages/NotFound')));
const SymptomHistoryPage = lazy(() => import('../pages/symptom-history/page').catch(() => import('../pages/NotFound')));
const SymptomDetailPage = lazy(() => import('../pages/symptom-detail/page').catch(() => import('../pages/NotFound')));
const MedicationTrackerPage = lazy(() => import('../pages/medication-tracker/page').catch(() => import('../pages/NotFound')));
const SignupPage = lazy(() => import('../pages/signup/page').catch(() => import('../pages/NotFound')));
const LoginPage = lazy(() => import('../pages/login/page').catch(() => import('../pages/NotFound')));
const ForgotPasswordPage = lazy(() => import('../pages/forgot-password/page').catch(() => import('../pages/NotFound')));
const OnboardingInterestsPage = lazy(() => import('../pages/onboarding-interests/page').catch(() => import('../pages/NotFound')));
const LinkTrackersPage = lazy(() => import('../pages/link-trackers/page').catch(() => import('../pages/NotFound')));
const SearchResultsPage = lazy(() => import('../pages/search-results/page').catch(() => import('../pages/NotFound')));
const ProductReviewsPage = lazy(() => import('../pages/product-reviews/page').catch(() => import('../pages/NotFound')));
const TermsPage = lazy(() => import('../pages/terms/page').catch(() => import('../pages/NotFound')));
const PrivacyPage = lazy(() => import('../pages/privacy/page').catch(() => import('../pages/NotFound')));
const HealthPrivacyPage = lazy(() => import('../pages/health-privacy/page').catch(() => import('../pages/NotFound')));
const CommunityGuidelinesPage = lazy(() => import('../pages/community-guidelines/page').catch(() => import('../pages/NotFound')));
const HelpCenterPage = lazy(() => import('../pages/help-center/page').catch(() => import('../pages/NotFound')));
const DiscoverMutualKinsPage = lazy(() => import('../pages/discover-mutual-kins/page'));

// Wrapper component for lazy loaded routes with error boundary
const LazyRouteWrapper = ({ children }: { children: React.ReactNode }) => (
  <ErrorBoundary>
    <Suspense fallback={<LoadingSpinner />}>
      {children}
    </Suspense>
  </ErrorBoundary>
);

const routes: RouteObject[] = [
  {
    path: '/',
    element: <LazyRouteWrapper><HomePage /></LazyRouteWrapper>,
  },
  {
    path: '/signup',
    element: <LazyRouteWrapper><SignupPage /></LazyRouteWrapper>,
  },
  {
    path: '/login',
    element: <LazyRouteWrapper><LoginPage /></LazyRouteWrapper>,
  },
  {
    path: '/forgot-password',
    element: <LazyRouteWrapper><ForgotPasswordPage /></LazyRouteWrapper>,
  },
  {
    path: '/onboarding/interests',
    element: <LazyRouteWrapper><OnboardingInterestsPage /></LazyRouteWrapper>,
  },
  {
    path: '/link-trackers',
    element: <LazyRouteWrapper><LinkTrackersPage /></LazyRouteWrapper>,
  },
  {
    path: '/community',
    element: <LazyRouteWrapper><CommunityPage /></LazyRouteWrapper>,
  },
  {
    path: '/create-post',
    element: <LazyRouteWrapper><CreatePostPage /></LazyRouteWrapper>,
  },
  {
    path: '/messages',
    element: <LazyRouteWrapper><MessagesPage /></LazyRouteWrapper>,
  },
  {
    path: '/chat',
    element: <LazyRouteWrapper><ChatPage /></LazyRouteWrapper>,
  },
  {
    path: '/profile',
    element: <LazyRouteWrapper><ProfilePage /></LazyRouteWrapper>,
  },
  {
    path: '/settings',
    element: <LazyRouteWrapper><SettingsPage /></LazyRouteWrapper>,
  },
  {
    path: '/notifications',
    element: <LazyRouteWrapper><NotificationsPage /></LazyRouteWrapper>,
  },
  {
    path: '/marketplace',
    element: <LazyRouteWrapper><MarketplacePage /></LazyRouteWrapper>,
  },
  {
    path: '/marketplace/notifications',
    element: <LazyRouteWrapper><MarketplaceNotificationsPage /></LazyRouteWrapper>,
  },
  {
    path: '/marketplace/product/:id',
    element: <LazyRouteWrapper><MarketplaceProductDetailPage /></LazyRouteWrapper>,
  },
  {
    path: '/marketplace/vendor-product/:id',
    element: <LazyRouteWrapper><MarketplaceVendorProductPage /></LazyRouteWrapper>,
  },
  {
    path: '/marketplace/create-listing',
    element: <LazyRouteWrapper><MarketplaceCreateListingPage /></LazyRouteWrapper>,
  },
  {
    path: '/marketplace/search',
    element: <LazyRouteWrapper><MarketplaceSearchPage /></LazyRouteWrapper>,
  },
  {
    path: '/marketplace/orders',
    element: <LazyRouteWrapper><MarketplaceOrdersPage /></LazyRouteWrapper>,
  },
  {
    path: '/cart',
    element: <LazyRouteWrapper><CartPage /></LazyRouteWrapper>,
  },
  {
    path: '/checkout',
    element: <LazyRouteWrapper><CheckoutPage /></LazyRouteWrapper>,
  },
  {
    path: '/checkout-payment',
    element: <LazyRouteWrapper><CheckoutPaymentPage /></LazyRouteWrapper>,
  },
  {
    path: '/order-confirmation',
    element: <LazyRouteWrapper><OrderConfirmationPage /></LazyRouteWrapper>,
  },
  {
    path: '/order-tracking/:orderId',
    element: <LazyRouteWrapper><OrderTrackingPage /></LazyRouteWrapper>,
  },
  {
    path: '/hcp-profile',
    element: <LazyRouteWrapper><HCPProfilePage /></LazyRouteWrapper>,
  },
  {
    path: '/resource-reader',
    element: <LazyRouteWrapper><ResourceReaderPage /></LazyRouteWrapper>,
  },
  {
    path: '/appointments',
    element: <LazyRouteWrapper><AppointmentsPage /></LazyRouteWrapper>,
  },
  {
    path: '/appointments/:id',
    element: <LazyRouteWrapper><AppointmentDetailPage /></LazyRouteWrapper>,
  },
  {
    path: '/appointments/new',
    element: <LazyRouteWrapper><NewAppointmentPage /></LazyRouteWrapper>,
  },
  {
    path: '/mytracker',
    element: <LazyRouteWrapper><MyTrackerPage /></LazyRouteWrapper>,
  },
  {
    path: '/journal',
    element: <LazyRouteWrapper><JournalPage /></LazyRouteWrapper>,
  },
  {
    path: '/journal-library',
    element: <LazyRouteWrapper><JournalLibraryPage /></LazyRouteWrapper>,
  },
  {
    path: '/journal-entry',
    element: <LazyRouteWrapper><JournalEntryPage /></LazyRouteWrapper>,
  },
  {
    path: '/journal-entry-detail/:id',
    element: <LazyRouteWrapper><JournalEntryDetailPage /></LazyRouteWrapper>,
  },
  {
    path: '/insights',
    element: <LazyRouteWrapper><InsightsPage /></LazyRouteWrapper>,
  },
  {
    path: '/insights-settings',
    element: <LazyRouteWrapper><InsightsSettingsPage /></LazyRouteWrapper>,
  },
  {
    path: '/weekly-digest',
    element: <LazyRouteWrapper><WeeklyDigestPage /></LazyRouteWrapper>,
  },
  {
    path: '/symptom-tracker',
    element: <LazyRouteWrapper><SymptomTrackerPage /></LazyRouteWrapper>,
  },
  {
    path: '/symptom-history',
    element: <LazyRouteWrapper><SymptomHistoryPage /></LazyRouteWrapper>,
  },
  {
    path: '/symptom-detail/:id',
    element: <LazyRouteWrapper><SymptomDetailPage /></LazyRouteWrapper>,
  },
  {
    path: '/search-results',
    element: <LazyRouteWrapper><SearchResultsPage /></LazyRouteWrapper>,
  },
  {
    path: '/product-reviews',
    element: <LazyRouteWrapper><ProductReviewsPage /></LazyRouteWrapper>,
  },
  {
    path: '/terms',
    element: <LazyRouteWrapper><TermsPage /></LazyRouteWrapper>,
  },
  {
    path: '/privacy',
    element: <LazyRouteWrapper><PrivacyPage /></LazyRouteWrapper>,
  },
  {
    path: '/health-privacy',
    element: <LazyRouteWrapper><HealthPrivacyPage /></LazyRouteWrapper>,
  },
  {
    path: '/community-guidelines',
    element: <LazyRouteWrapper><CommunityGuidelinesPage /></LazyRouteWrapper>,
  },
  {
    path: '/help-center',
    element: <LazyRouteWrapper><HelpCenterPage /></LazyRouteWrapper>,
  },
  {
    path: '/appointment-reschedule',
    element: lazy(() => import('../pages/appointment-reschedule/page'))
  },
  {
    path: '/appointment-cancel',
    element: lazy(() => import('../pages/appointment-cancel/page'))
  },
  {
    path: '/discover-mutual-kins',
    element: <DiscoverMutualKinsPage />
  },
  {
    path: '*',
    element: <LazyRouteWrapper><NotFoundPage /></LazyRouteWrapper>,
  },
];

export default routes;
