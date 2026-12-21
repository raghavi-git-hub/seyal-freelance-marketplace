import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import WelcomeAuthPage from "./pages/WelcomeAuthPage";
import RoleSelectPage from "./pages/RoleSelectPage";
import ProfileReviewPage from "./pages/ProfileReviewPage";
import FreelancerSetupPage from "./pages/FreelancerSetupPage";
import FreelancerAssessmentPage from "./pages/FreelancerAssessmentPage";
import FreelancerDashboardPage from "./pages/FreelancerDashboardPage";
import ClientSetupPage from "./pages/ClientSetupPage";
import ClientVoiceSearchPage from "./pages/ClientVoiceSearchPage";
import FreelancerProfilePage from "./pages/FreelancerProfilePage";
import MessagesPage from "./pages/MessagesPage";
import MembershipPage from "./pages/MembershipPage";
import SafeZonePage from "./pages/SafeZonePage";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryDetailPage from "./pages/CategoryDetailPage";
import CareerGuidePage from "./pages/CareerGuidePage";
import PreviewStudioPage from "./pages/PreviewStudioPage";
import OAuthChooserPage from "./pages/OAuthChooserPage";
import AuthCallbackPage from "./pages/AuthCallbackPage";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WelcomeAuthPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
          <Route path="/oauth/:provider" element={<OAuthChooserPage />} />
          <Route path="/role" element={<RoleSelectPage />} />
          <Route path="/review" element={<ProfileReviewPage />} />
          <Route path="/freelancer/setup" element={<FreelancerSetupPage />} />
          <Route path="/freelancer/assessment" element={<FreelancerAssessmentPage />} />
          <Route path="/freelancer/dashboard" element={<FreelancerDashboardPage />} />
          <Route path="/client/setup" element={<ClientSetupPage />} />
          <Route path="/client/search" element={<ClientVoiceSearchPage />} />
          <Route path="/freelancer/:id" element={<FreelancerProfilePage />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/safe-zone" element={<SafeZonePage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/categories/:slug" element={<CategoryDetailPage />} />
          <Route path="/career-guide" element={<CareerGuidePage />} />
          <Route path="/preview-studio" element={<PreviewStudioPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
