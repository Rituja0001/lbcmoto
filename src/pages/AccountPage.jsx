import { useState, useEffect } from "react";
import {
  User,
  Package,
  MapPin,
  Heart,
  LogOut,
  LayoutDashboard,
  ChevronRight,
  Compass,
  CheckCircle2,
  Truck,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { handleImgError } from "../utils/api";
import Footer from "../components/Footer";

export default function AccountPage({ onNavigateHome, onSelectProduct }) {
  const { user, orders, loadingProfile, login, register, logout, updateProfile, refreshProfile } = useAuth();
  const { wishlistCount, setIsWishlistOpen } = useWishlist();

  const [authMode, setAuthMode] = useState("login");
  const [authForm, setAuthForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);

  const [activeTab, setActiveTab] = useState("dashboard");
  const [profileForm, setProfileForm] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    if (user) {
      setProfileForm({
        first_name: user.first_name || "",
        last_name: user.last_name || "",
        phone: user.phone || "",
        address: user.address || "",
        city: user.city || "",
        state: user.state || "",
        pincode: user.pincode || "",
        country: user.country || "India",
      });
    }
  }, [user]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");
    setAuthBusy(true);
    try {
      if (authMode === "login") {
        await login(authForm.email, authForm.password);
      } else {
        await register(authForm);
      }
    } catch (err) {
      setAuthError(err.message || "Authentication failed");
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaveMessage("");
    try {
      await updateProfile(profileForm);
      setSaveMessage("Profile & delivery address saved!");
      setTimeout(() => setSaveMessage(""), 3000);
    } catch (err) {
      setSaveMessage(err.message || "Could not update profile.");
    }
  };

  if (!user) {
    return (
      <div className="w-full min-h-screen bg-[#07090D] text-white flex flex-col font-sora pt-20">
        <div className="flex-1 flex items-center justify-center px-4 py-12">
          <div className="w-full max-w-md rounded-2xl bg-[#10141D] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FECD08]/10 border border-[#FECD08]/30 text-[#FECD08] text-[10px] font-rajdhani font-black uppercase tracking-widest">
                Rider Portal
              </div>
              <h1 className="font-rajdhani font-black text-3xl uppercase text-white">
                {authMode === "login" ? "Sign In" : "Create Account"}
              </h1>
              <p className="text-xs text-zinc-400">
                Track your orders, manage saved addresses, and access your wishlist.
              </p>
            </div>

            <div className="grid grid-cols-2 p-1 rounded-xl bg-black/40 border border-white/10">
              <button
                type="button"
                onClick={() => { setAuthMode("login"); setAuthError(""); }}
                className={`py-2 rounded-lg font-rajdhani font-bold text-xs uppercase tracking-wider cursor-pointer transition-all ${
                  authMode === "login" ? "bg-[#FECD08] text-slate-950 font-black" : "text-zinc-400 hover:text-white"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode("register"); setAuthError(""); }}
                className={`py-2 rounded-lg font-rajdhani font-bold text-xs uppercase tracking-wider cursor-pointer transition-all ${
                  authMode === "register" ? "bg-[#FECD08] text-slate-950 font-black" : "text-zinc-400 hover:text-white"
                }`}
              >
                Register
              </button>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-300">
                {authError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {authMode === "register" && (
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="First Name *"
                    value={authForm.first_name}
                    onChange={(e) => setAuthForm((p) => ({ ...p, first_name: e.target.value }))}
                    className="bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#FECD08] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={authForm.last_name}
                    onChange={(e) => setAuthForm((p) => ({ ...p, last_name: e.target.value }))}
                    className="bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#FECD08] focus:outline-none"
                  />
                </div>
              )}

              <input
                type="email"
                required
                placeholder="Email Address *"
                value={authForm.email}
                onChange={(e) => setAuthForm((p) => ({ ...p, email: e.target.value }))}
                className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#FECD08] focus:outline-none"
              />

              {authMode === "register" && (
                <input
                  type="tel"
                  placeholder="Phone Number"
                  value={authForm.phone}
                  onChange={(e) => setAuthForm((p) => ({ ...p, phone: e.target.value }))}
                  className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#FECD08] focus:outline-none"
                />
              )}

              <input
                type="password"
                required
                placeholder="Password *"
                value={authForm.password}
                onChange={(e) => setAuthForm((p) => ({ ...p, password: e.target.value }))}
                className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:border-[#FECD08] focus:outline-none"
              />

              <button
                type="submit"
                disabled={authBusy}
                className="w-full py-3 rounded-xl bg-[#FECD08] hover:bg-white text-slate-950 font-rajdhani font-black text-sm uppercase tracking-wider cursor-pointer transition-colors disabled:opacity-60"
              >
                {authBusy ? "Please wait..." : authMode === "login" ? "Sign In" : "Create Account"}
              </button>
            </form>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "orders", label: `My Orders (${orders.length})`, icon: Package },
    { id: "address", label: "Saved Address", icon: MapPin },
    { id: "profile", label: "Profile Settings", icon: User },
  ];

  return (
    <div className="w-full min-h-screen bg-[#07090D] text-white flex flex-col font-sora pt-16 sm:pt-20">
      <section className="w-full border-b border-white/10 bg-[#0A0C10]/90 py-3">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-8 flex items-center gap-2 text-xs font-rajdhani font-bold uppercase text-zinc-400">
          <button onClick={onNavigateHome} className="hover:text-[#FECD08] flex items-center gap-1 cursor-pointer">
            <Compass className="w-3.5 h-3.5 text-[#FECD08]" /> HOME
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
          <span className="text-[#FECD08]">MY ACCOUNT</span>
        </div>
      </section>

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <aside className="lg:col-span-3 space-y-2">
            <div className="p-5 rounded-2xl bg-[#10141D] border border-white/10 mb-4">
              <div className="text-[10px] font-rajdhani font-black uppercase tracking-widest text-[#FECD08]">
                Rider Account
              </div>
              <div className="font-rajdhani font-black text-xl text-white mt-1 truncate">
                {user.first_name || "Rider"} {user.last_name || ""}
              </div>
              <div className="text-xs text-zinc-400 truncate">{user.email}</div>
            </div>

            <div className="rounded-2xl bg-[#10141D] border border-white/10 p-2 space-y-1">
              {tabs.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-rajdhani font-bold text-sm uppercase tracking-wider transition-colors cursor-pointer ${
                      activeTab === t.id
                        ? "bg-[#FECD08] text-slate-950 font-black"
                        : "text-zinc-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{t.label}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setIsWishlistOpen(true)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl font-rajdhani font-bold text-sm uppercase tracking-wider text-zinc-300 hover:bg-white/5 hover:text-white transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <Heart className="w-4 h-4 text-[#FECD08]" />
                  <span>Wishlist</span>
                </span>
                <span className="text-xs font-black text-[#FECD08]">{wishlistCount}</span>
              </button>

              <button
                type="button"
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-rajdhani font-bold text-sm uppercase tracking-wider text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>

          <section className="lg:col-span-9 rounded-2xl bg-[#10141D] border border-white/10 p-6 sm:p-8 shadow-2xl">
            {activeTab === "dashboard" && (
              <div className="space-y-6">
                <h2 className="font-rajdhani font-black text-2xl uppercase text-white">
                  Base Operations
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-5 rounded-xl bg-black/40 border border-white/10">
                    <div className="text-xs text-zinc-400 uppercase font-rajdhani font-bold">Total Orders</div>
                    <div className="text-3xl font-rajdhani font-black text-[#FECD08] mt-1">{orders.length}</div>
                  </div>
                  <div className="p-5 rounded-xl bg-black/40 border border-white/10">
                    <div className="text-xs text-zinc-400 uppercase font-rajdhani font-bold">Saved Wishlist</div>
                    <div className="text-3xl font-rajdhani font-black text-white mt-1">{wishlistCount}</div>
                  </div>
                  <div className="p-5 rounded-xl bg-black/40 border border-white/10">
                    <div className="text-xs text-zinc-400 uppercase font-rajdhani font-bold">Default City</div>
                    <div className="text-xl font-rajdhani font-black text-white mt-2 truncate">
                      {user.city || "Not set"}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-rajdhani font-black text-2xl uppercase text-white">
                    My Orders
                  </h2>
                  <button
                    type="button"
                    onClick={() => refreshProfile()}
                    className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-rajdhani font-bold uppercase text-[#FECD08] cursor-pointer"
                  >
                    {loadingProfile ? "Refreshing..." : "Refresh"}
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="py-12 text-center text-zinc-400 text-sm">
                    You have not placed any orders yet.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((ord) => (
                      <div key={ord.id} className="p-5 rounded-xl bg-black/40 border border-white/10 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                          <div>
                            <div className="font-rajdhani font-black text-lg text-[#FECD08]">
                              {ord.order_number}
                            </div>
                            <div className="text-[11px] text-zinc-400">
                              {new Date(ord.created_at).toLocaleDateString()} • {ord.payment_method} ({ord.is_paid ? "Paid" : "Pending"})
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-rajdhani font-black uppercase text-white">
                              {ord.status}
                            </span>
                            <span className="font-rajdhani font-black text-lg text-white">
                              ₹ {Number(ord.total_price || 0).toLocaleString("en-IN")}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {(ord.items || []).map((it, idx) => (
                            <div key={it.id || idx} className="flex items-center gap-3 text-xs">
                              <img
                                src={it.image}
                                alt={it.title}
                                onError={handleImgError}
                                className="w-10 h-10 rounded-lg object-cover bg-black/50"
                              />
                              <div className="flex-1 min-w-0">
                                <div
                                  className="font-semibold text-white truncate cursor-pointer hover:text-[#FECD08]"
                                  onClick={() => it.product_id && onSelectProduct && onSelectProduct(String(it.product_id))}
                                >
                                  {it.title}
                                </div>
                                <div className="text-zinc-400">
                                  Qty: {it.quantity} {it.color ? `• ${it.color}` : ""}
                                </div>
                              </div>
                              <div className="font-rajdhani font-bold text-zinc-200">
                                ₹ {Number(it.price * it.quantity).toLocaleString("en-IN")}
                              </div>
                            </div>
                          ))}
                        </div>

                        {ord.tracking_number && (
                          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-300">
                            <span className="flex items-center gap-1.5">
                              <Truck className="w-4 h-4 text-[#FECD08]" />
                              Courier: <strong>{ord.courier_name || "Express"}</strong> • Tracking: <strong>{ord.tracking_number}</strong>
                            </span>
                            {ord.tracking_url && (
                              <a
                                href={ord.tracking_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#FECD08] hover:underline flex items-center gap-1"
                              >
                                Track Package <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {(activeTab === "address" || activeTab === "profile") && (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <h2 className="font-rajdhani font-black text-2xl uppercase text-white">
                  {activeTab === "address" ? "Saved Delivery Address" : "Profile Settings"}
                </h2>
                {saveMessage && (
                  <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{saveMessage}</span>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={profileForm.first_name}
                    onChange={(e) => setProfileForm((p) => ({ ...p, first_name: e.target.value }))}
                    className="bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FECD08] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={profileForm.last_name}
                    onChange={(e) => setProfileForm((p) => ({ ...p, last_name: e.target.value }))}
                    className="bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FECD08] focus:outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                    className="bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FECD08] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Pincode"
                    value={profileForm.pincode}
                    onChange={(e) => setProfileForm((p) => ({ ...p, pincode: e.target.value }))}
                    className="bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FECD08] focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Street Address"
                  value={profileForm.address}
                  onChange={(e) => setProfileForm((p) => ({ ...p, address: e.target.value }))}
                  className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FECD08] focus:outline-none"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    value={profileForm.city}
                    onChange={(e) => setProfileForm((p) => ({ ...p, city: e.target.value }))}
                    className="bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FECD08] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={profileForm.state}
                    onChange={(e) => setProfileForm((p) => ({ ...p, state: e.target.value }))}
                    className="bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:border-[#FECD08] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#FECD08] hover:bg-white text-slate-950 font-rajdhani font-black text-xs uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Save Changes
                </button>
              </form>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
