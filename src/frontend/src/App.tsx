import { Layout } from "@/components/Layout";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy-loaded pages
const HomePage = lazy(() =>
  import("@/pages/Home").then((m) => ({ default: m.HomePage })),
);
const MarketplacePage = lazy(() =>
  import("@/pages/Marketplace").then((m) => ({ default: m.MarketplacePage })),
);
const SellerDashboardPage = lazy(() =>
  import("@/pages/SellerDashboard").then((m) => ({
    default: m.SellerDashboardPage,
  })),
);
const MyNotesPage = lazy(() =>
  import("@/pages/MyNotes").then((m) => ({ default: m.MyNotesPage })),
);
const NoteDetailPage = lazy(() =>
  import("@/pages/NoteDetail").then((m) => ({ default: m.NoteDetailPage })),
);
const NoteViewerPage = lazy(() =>
  import("@/pages/NoteViewer").then((m) => ({ default: m.NoteViewerPage })),
);
const LoginPage = lazy(() =>
  import("@/pages/Login").then((m) => ({ default: m.LoginPage })),
);
const RegisterPage = lazy(() =>
  import("@/pages/Register").then((m) => ({ default: m.RegisterPage })),
);
const CollegeNotesPage = lazy(() =>
  import("@/pages/CollegeNotes").then((m) => ({ default: m.CollegeNotesPage })),
);
const CollegeSectionPage = lazy(() =>
  import("@/pages/CollegeSection").then((m) => ({
    default: m.CollegeSectionPage,
  })),
);
const CoursesPage = lazy(() =>
  import("@/pages/Courses").then((m) => ({ default: m.CoursesPage })),
);
const ExamsPage = lazy(() =>
  import("@/pages/Exams").then((m) => ({ default: m.ExamsPage })),
);
const ExamSectionPage = lazy(() =>
  import("@/pages/ExamSection").then((m) => ({ default: m.ExamSectionPage })),
);
const CourseSectionPage = lazy(() =>
  import("@/pages/CourseSection").then((m) => ({
    default: m.CourseSectionPage,
  })),
);
const WalletPage = lazy(() =>
  import("@/pages/Wallet").then((m) => ({ default: m.WalletPage })),
);
const AdminDashboardPage = lazy(() =>
  import("@/pages/AdminDashboard").then((m) => ({
    default: m.AdminDashboardPage,
  })),
);
const TermsAndConditionsPage = lazy(() =>
  import("@/pages/TermsAndConditions").then((m) => ({
    default: m.TermsAndConditionsPage,
  })),
);
const PrivacyPolicyPage = lazy(() =>
  import("@/pages/PrivacyPolicy").then((m) => ({
    default: m.PrivacyPolicyPage,
  })),
);
const RefundPolicyPage = lazy(() =>
  import("@/pages/RefundPolicy").then((m) => ({ default: m.RefundPolicyPage })),
);
const HowItWorksPage = lazy(() =>
  import("@/pages/HowItWorks").then((m) => ({ default: m.HowItWorksPage })),
);
const ReferralDashboardPage = lazy(() =>
  import("@/pages/ReferralDashboard").then((m) => ({
    default: m.ReferralDashboardPage,
  })),
);

function PageLoader() {
  return (
    <div className="p-6">
      <LoadingSkeleton variant="card" count={6} />
    </div>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => <Outlet />,
});

// Routes with layout
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Layout showSidebar={false}>
      <Suspense fallback={<PageLoader />}>
        <HomePage />
      </Suspense>
    </Layout>
  ),
});

const marketplaceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/marketplace",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <MarketplacePage />
      </Suspense>
    </Layout>
  ),
});

const sellerDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/seller-dashboard",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <SellerDashboardPage />
      </Suspense>
    </Layout>
  ),
});

const myNotesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/my-notes",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <MyNotesPage />
      </Suspense>
    </Layout>
  ),
});

const noteDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/note/$id",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <NoteDetailPage />
      </Suspense>
    </Layout>
  ),
});

const noteViewerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/viewer/$id",
  component: () => (
    <Layout showSidebar={false}>
      <Suspense fallback={<PageLoader />}>
        <NoteViewerPage />
      </Suspense>
    </Layout>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => (
    <Layout showSidebar={false}>
      <Suspense fallback={<PageLoader />}>
        <LoginPage />
      </Suspense>
    </Layout>
  ),
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: () => (
    <Layout showSidebar={false}>
      <Suspense fallback={<PageLoader />}>
        <RegisterPage />
      </Suspense>
    </Layout>
  ),
});

const collegeNotesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/college-notes",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <CollegeNotesPage />
      </Suspense>
    </Layout>
  ),
});

const collegeSectionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/college-notes/$collegeName",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <CollegeSectionPage />
      </Suspense>
    </Layout>
  ),
});

const coursesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/courses",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <CoursesPage />
      </Suspense>
    </Layout>
  ),
});

const examsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/exams",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <ExamsPage />
      </Suspense>
    </Layout>
  ),
});

const examSectionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/exam/$examType",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <ExamSectionPage />
      </Suspense>
    </Layout>
  ),
});

const courseSectionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/course/$courseType",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <CourseSectionPage />
      </Suspense>
    </Layout>
  ),
});

const walletRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/wallet",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <WalletPage />
      </Suspense>
    </Layout>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <Layout showSidebar={false}>
      <Suspense fallback={<PageLoader />}>
        <AdminDashboardPage />
      </Suspense>
    </Layout>
  ),
});

const termsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/terms",
  component: () => (
    <Layout showSidebar={false}>
      <Suspense fallback={<PageLoader />}>
        <TermsAndConditionsPage />
      </Suspense>
    </Layout>
  ),
});

const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/privacy",
  component: () => (
    <Layout showSidebar={false}>
      <Suspense fallback={<PageLoader />}>
        <PrivacyPolicyPage />
      </Suspense>
    </Layout>
  ),
});

const refundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/refund",
  component: () => (
    <Layout showSidebar={false}>
      <Suspense fallback={<PageLoader />}>
        <RefundPolicyPage />
      </Suspense>
    </Layout>
  ),
});

const howItWorksRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/how-it-works",
  component: () => (
    <Layout showSidebar={false}>
      <Suspense fallback={<PageLoader />}>
        <HowItWorksPage />
      </Suspense>
    </Layout>
  ),
});

const referralRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/referral",
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <ReferralDashboardPage />
      </Suspense>
    </Layout>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  marketplaceRoute,
  sellerDashboardRoute,
  myNotesRoute,
  noteDetailRoute,
  noteViewerRoute,
  loginRoute,
  registerRoute,
  collegeNotesRoute,
  collegeSectionRoute,
  coursesRoute,
  examsRoute,
  examSectionRoute,
  courseSectionRoute,
  walletRoute,
  adminRoute,
  termsRoute,
  privacyRoute,
  refundRoute,
  howItWorksRoute,
  referralRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
