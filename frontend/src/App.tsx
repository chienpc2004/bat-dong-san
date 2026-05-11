import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { PropertyDetail } from './pages/PropertyDetail';
import { Blog } from './pages/Blog';
import { BlogPostDetail } from './pages/BlogPostDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminProperties } from './pages/admin/AdminProperties';
import { AdminBlog } from './pages/admin/AdminBlog';
import { AdminContacts } from './pages/admin/AdminContacts';
import { AdminSettings } from './pages/admin/AdminSettings';
import { Moderation } from './pages/admin/Moderation';
import { Login as AdminLogin } from './pages/admin/Login';
import { Login as MemberLogin } from './pages/Login';
import { PostProperty } from './pages/PostProperty';
import { Wishlist } from './pages/Wishlist';
import { MyProperties } from './pages/MyProperties';
import { UserSettings } from './pages/UserSettings';
import { UserNotifications } from './pages/UserNotifications';
import { Dashboard } from './pages/Dashboard';
import { useStore } from './store/useStore';
import { ToastContainer } from './components/common/Toast';
import { Chat } from './components/chat/Chat';
import { useEffect } from 'react';

function App() {
  const { fetchAllData, isLoading, error, user, fetchWishlist } = useStore();

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  useEffect(() => {
    if (user?.token) {
      fetchWishlist();
    }
  }, [user, fetchWishlist]);

  if (isLoading && !error) {
    return (
      <div className="h-screen w-full bg-luxury-black flex flex-col items-center justify-center">
        <div className="w-20 h-20 border-2 border-luxury-gold/20 border-t-luxury-gold rounded-full animate-spin mb-6"></div>
        <p className="text-luxury-gold tracking-[0.3em] uppercase text-xs animate-pulse">Đang tải trải nghiệm...</p>
      </div>
    );
  }

  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen bg-luxury-black text-white selection:bg-luxury-gold selection:text-luxury-black">
        {error && (
          <div className="fixed top-0 left-0 w-full z-[100] bg-red-600/90 text-white text-center py-2 text-sm">
            {error} - Đang hiển thị dữ liệu dự phòng.
          </div>
        )}
        
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="properties" element={<AdminProperties />} />
            <Route path="blog" element={<AdminBlog />} />
            <Route path="contacts" element={<AdminContacts />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="moderation" element={<Moderation />} />
          </Route>

          {/* Public Routes */}
          <Route
            path="/*"
            element={
              <>
                <Navbar />
                <main>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/properties" element={<Properties />} />
                    <Route path="/properties/:id" element={<PropertyDetail />} />
                    <Route path="/blog" element={<Blog />} />
                    <Route path="/blog/:id" element={<BlogPostDetail />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/login" element={<MemberLogin />} />
                    <Route path="/post-property" element={<PostProperty />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/my-properties" element={<MyProperties />} />
                    <Route path="/settings" element={<UserSettings />} />
                    <Route path="/notifications" element={<UserNotifications />} />
                  </Routes>
                </main>
                <Footer />
              </>
            }
          />
        </Routes>
        <Chat />
        <ToastContainer />
      </div>
    </Router>
  );
}

export default App;
