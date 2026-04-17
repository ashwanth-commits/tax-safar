import { Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './layouts/SiteLayout'
import {
  AuthPage,
  BlogPage,
  ContactPage,
  FaqPage,
  HomePage,
  NotFoundPage,
  ServicePage,
  StaticPage,
} from './pages'

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<StaticPage pageKey="about" />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/support" element={<StaticPage pageKey="support" />} />
        <Route path="/terms" element={<StaticPage pageKey="terms" />} />
        <Route path="/privacy" element={<StaticPage pageKey="privacy" />} />
        <Route path="/payment-policy" element={<StaticPage pageKey="payment" />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/login" element={<AuthPage type="login" />} />
        <Route path="/register" element={<AuthPage type="register" />} />
      </Route>
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
