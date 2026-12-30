import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CategoriesPage from "./pages/CategoriesPage";
import ProductPage from "./pages/ProductPage";
import CollectionPage from "./pages/CollectionPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ContactUsPage from "./pages/ContactUsPage";
import AboutUsPage from "./pages/AboutUsPage";
import SosButtonTermsPage from "./pages/SosButtonTermsPage";
import MotoMapsTermsPage from "./pages/MotoMapsTermsPage";
import WarrantyRegistrationPage from "./pages/WarrantyRegistrationPage";
import NotFoundPage from "./pages/NotFoundPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsConditionsPage from "./pages/TermsConditionsPage";
import RefundPolicyPage from "./pages/RefundPolicyPage";
import AccountPage from "./pages/AccountPage";
import TrackOrderPage from "./pages/TrackOrderPage";
import MotoMapsPage from "./pages/MotoMapsPage";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { AuthProvider } from "./context/AuthContext";
import WishlistModal from "./components/WishlistModal";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import { slugifyGroup } from "./utils/navigate";

function parseLocation() {
  if (typeof window === "undefined") {
    if (p === "/" || p === "/home") {
    return { page: "home", categoryGroup: "All Categories", categorySlug: "", productId: "carpuride-w702bs" };
  }

  return { page: "not-found", categoryGroup: "All Categories", categorySlug: "", productId: "" };
  }

  const hash = window.location.hash || "";
  let pathname = window.location.pathname || "/";
  let search = window.location.search || "";

  // Normalize legacy #hash URLs to clean URLs without #
  if (hash) {
    const cleanHash = hash.replace(/^#/, "");
    const cleanPath = cleanHash.startsWith("/") ? cleanHash : `/${cleanHash}`;
    if (cleanPath && cleanPath !== "/home") {
      window.history.replaceState({}, "", cleanPath);
      const u = new URL(window.location.href);
      pathname = u.pathname;
      search = u.search;
    } else {
      window.history.replaceState({}, "", "/");
      pathname = "/";
      search = "";
    }
  }

  const p = pathname.replace(/\/+$/, "") || "/";
  const params = new URLSearchParams(search);
  const groupParam = params.get("group") || "";

  let categoryGroup = "All Categories";
  if (groupParam) {
    const cleanG = groupParam.replace(/-/g, " ").toLowerCase();
    if (cleanG.includes("nav") || cleanG.includes("cockpit")) categoryGroup = "Navigation & Cockpit";
    else if (cleanG.includes("comm") || cleanG.includes("audio") || cleanG.includes("intercom") || cleanG.includes("light") || cleanG.includes("aux") || cleanG.includes("safety")) categoryGroup = "Intercoms & Aux Lights";
    else if (cleanG.includes("access")) categoryGroup = "Accessories & Touring";
    else if (cleanG.includes("touring")) categoryGroup = "Touring Gears";
    else if (cleanG.includes("apparel")) categoryGroup = "Touring Gears";
    else categoryGroup = groupParam;
  }

  if (p === "/moto-maps" || p === "/categories/moto-maps" || p === "/products/moto-maps") {
    return { page: "moto-maps", categoryGroup: "Touring Gears", categorySlug: "", productId: "carpuride-w702bs" };
  }

  if (p.startsWith("/categories/")) {
    const slug = p.slice("/categories/".length);
    return { page: "products", categoryGroup, categorySlug: slug, productId: "carpuride-w702bs" };
  }
  if (p === "/categories" || p.startsWith("/category")) {
    return { page: "categories", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  }
  if (p.startsWith("/products/")) {
    const slug = p.slice("/products/".length);
    return { page: "products", categoryGroup, categorySlug: slug, productId: "carpuride-w702bs" };
  }
  if (p === "/products") {
    return { page: "products", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  }
  if (p.startsWith("/product/")) {
    const id = p.slice("/product/".length) || "carpuride-w702bs";
    return { page: "product", categoryGroup, categorySlug: "", productId: id };
  }
  if (p === "/product") {
    return { page: "product", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  }
  if (p.startsWith("/cart")) return { page: "cart", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  if (p.startsWith("/checkout")) return { page: "checkout", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  if (p.startsWith("/contact")) return { page: "contact", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  if (p.startsWith("/track-order")) return { page: "track-order", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  if (p.startsWith("/account") || p.startsWith("/profile")) return { page: "account", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  if (p.startsWith("/about")) return { page: "about", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  if (p.startsWith("/privacy-policy") || p === "/privacy") return { page: "privacy", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  if (p.startsWith("/sos-button-terms")) return { page: "sos-terms", categoryGroup, categorySlug: "", productId: "" };
  if (p.startsWith("/moto-maps-terms")) return { page: "moto-maps-terms", categoryGroup, categorySlug: "", productId: "" };
  if (p.startsWith("/warranty-registration") || p.startsWith("/register-warranty")) {
    return { page: "warranty-registration", categoryGroup, categorySlug: "", productId: "" };
  }
  if (p.startsWith("/terms-and-conditions") || p === "/terms") return { page: "terms", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  if (p.startsWith("/refund-policy") || p.startsWith("/shipping-policy") || p.startsWith("/warranty")) {
    return { page: "refund", categoryGroup, categorySlug: "", productId: "carpuride-w702bs" };
  }

  if (p === "/" || p === "/home") {
    return { page: "home", categoryGroup: "All Categories", categorySlug: "", productId: "carpuride-w702bs" };
  }

  return { page: "not-found", categoryGroup: "All Categories", categorySlug: "", productId: "" };
}

function AppContent() {
  const initial = parseLocation();
  const [selectedProductId, setSelectedProductId] = useState(initial.productId);
  const [selectedCategoryGroup, setSelectedCategoryGroup] = useState(initial.categoryGroup);
  const [selectedCategorySlug, setSelectedCategorySlug] = useState(initial.categorySlug);
  const [currentPage, setCurrentPage] = useState(initial.page);

  useEffect(() => {
    const syncRoute = () => {
      const next = parseLocation();
      setCurrentPage(next.page);
      setSelectedCategoryGroup(next.categoryGroup);
      setSelectedCategorySlug(next.categorySlug);
      if (next.productId) setSelectedProductId(next.productId);
    };

    window.addEventListener("popstate", syncRoute);
    window.addEventListener("hashchange", syncRoute);
    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("hashchange", syncRoute);
    };
  }, []);

  // Always open every navigated page from the very top + update document title (SEO)
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const titleMap = {
      home: "LBC Moto | Motorcycle Navigation, Dashcams, Radar & Touring Gear",
      categories: "Categories | LBC Moto",
      products: "Shop Gear | LBC Moto",
      product: "Product Details | LBC Moto",
      cart: "Shopping Cart | LBC Moto",
      checkout: "Checkout | LBC Moto",
      contact: "Contact Us | LBC Moto",
      "track-order": "Track Your Order | LBC Moto",
      account: "My Account | LBC Moto",
      about: "About Us | LBC Moto",
      privacy: "Privacy Policy | LBC Moto",
      terms: "Terms & Conditions | LBC Moto",
      refund: "Return, Repair & Warranty Policy | LBC Moto",
      "sos-terms": "SOS Button App Terms | LBC Moto",
      "moto-maps-terms": "MOTO Maps Terms of Use | LBC Moto",
      "moto-maps": "MOTO Maps | LBC Moto",
      "warranty-registration": "Warranty Registration | LBC Moto",
      "not-found": "Page Not Found | LBC Moto",
    };
    document.title = titleMap[currentPage] || "LBC Moto";
  }, [currentPage, selectedProductId, selectedCategorySlug, selectedCategoryGroup]);

  const handleNavigate = (page, param) => {
    setCurrentPage(page);
    let targetPath = "/";

    if (page === "categories") {
      const rawGrp = param || "All Categories";
      const cleanG = String(rawGrp).replace(/-/g, " ").toLowerCase();
      let grp = rawGrp;
      if (cleanG === "all categories" || cleanG === "all") grp = "All Categories";
      else if (cleanG.includes("nav") || cleanG.includes("cockpit")) grp = "Navigation & Cockpit";
      else if (cleanG.includes("comm") || cleanG.includes("audio") || cleanG.includes("intercom") || cleanG.includes("light") || cleanG.includes("aux") || cleanG.includes("safety")) grp = "Intercoms & Aux Lights";
      else if (cleanG.includes("access")) grp = "Accessories & Touring";
      else if (cleanG.includes("touring") || cleanG.includes("apparel")) grp = "Touring Gears";
      setSelectedCategoryGroup(grp);
      targetPath = grp && grp !== "All Categories" ? `/categories?group=${slugifyGroup(grp)}` : "/categories";
    } else if (page === "products" || page === "collection") {
      const catSlug = param || "";
      if (slugifyGroup(catSlug) === "moto-maps") {
        setCurrentPage("moto-maps");
        targetPath = "/moto-maps";
      } else {
        setSelectedCategorySlug(catSlug);
        setCurrentPage("products");
        targetPath = catSlug ? `/categories/${slugifyGroup(catSlug)}` : "/products";
      }
    } else if (page === "moto-maps") {
      targetPath = "/moto-maps";
    } else if (page === "cart") {
      targetPath = "/cart";
    } else if (page === "checkout") {
      targetPath = "/checkout";
    } else if (page === "contact") {
      targetPath = "/contact";
    } else if (page === "track-order") {
      targetPath = "/track-order";
    } else if (page === "account") {
      targetPath = "/account";
    } else if (page === "about") {
      targetPath = param === "faq" ? "/about/faq" : "/about";
    } else if (page === "privacy") {
      targetPath = "/privacy-policy";
    } else if (page === "sos-terms") {
      targetPath = "/sos-button-terms";
    } else if (page === "moto-maps-terms") {
      targetPath = "/moto-maps-terms";
    } else if (page === "warranty-registration") {
      targetPath = "/warranty-registration";
    } else if (page === "terms") {
      targetPath = "/terms-and-conditions";
    } else if (page === "refund") {
      targetPath = "/refund-policy";
    } else if (page === "product") {
      const pId = param || selectedProductId || "carpuride-w702bs";
      setSelectedProductId(pId);
      targetPath = `/product/${pId}`;
    }

    if (window.location.pathname + window.location.search !== targetPath || window.location.hash) {
      window.history.pushState({}, "", targetPath);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  const handleSelectProduct = (productId, variantParam = "") => {
    const pId = productId || "carpuride-w702bs";
    setSelectedProductId(pId);
    setCurrentPage("product");
    const qs = variantParam ? `?variant=${encodeURIComponent(String(variantParam))}` : "";
    window.history.pushState({}, "", `/product/${pId}${qs}`);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  return (
    <div className="min-h-screen w-full bg-[#0A0C10] text-white flex flex-col font-sora selection:bg-[#FECD08] selection:text-[#212121] relative overflow-x-hidden">
      {/* Global Transparent Sticky Navbar */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <WishlistModal onSelectProduct={handleSelectProduct} />
      <FloatingWhatsApp />

      {currentPage === "categories" ? (
        <CategoriesPage
          initialGroup={selectedCategoryGroup}
          onNavigateHome={() => handleNavigate("home")}
          onNavigateCollection={(catSlug) => handleNavigate("products", catSlug)}
          onSelectProduct={handleSelectProduct}
        />
      ) : currentPage === "moto-maps" ? (
        <MotoMapsPage
          onNavigateHome={() => handleNavigate("home")}
          onNavigateCategories={() => handleNavigate("categories", "Touring Gears")}
          onNavigateCollection={(catSlug) => handleNavigate("products", catSlug)}
        />
      ) : currentPage === "products" ? (
        <CollectionPage
          categorySlug={selectedCategorySlug}
          onNavigateHome={() => handleNavigate("home")}
          onNavigateCategories={() => handleNavigate("categories")}
          onSelectProduct={handleSelectProduct}
        />
      ) : currentPage === "product" ? (
        <ProductPage
          productId={selectedProductId}
          onNavigateHome={() => handleNavigate("home")}
          onNavigateCategories={() => handleNavigate("categories")}
          onNavigateCheckout={() => handleNavigate("checkout")}
          onSelectProduct={handleSelectProduct}
        />
      ) : currentPage === "cart" ? (
        <CartPage
          onNavigateHome={() => handleNavigate("home")}
          onNavigateCategories={() => handleNavigate("categories")}
          onNavigateCheckout={() => handleNavigate("checkout")}
          onSelectProduct={handleSelectProduct}
        />
      ) : currentPage === "checkout" ? (
        <CheckoutPage
          onNavigateHome={() => handleNavigate("home")}
          onNavigateCart={() => handleNavigate("cart")}
          onNavigateCategories={() => handleNavigate("categories")}
        />
      ) : currentPage === "contact" ? (
        <ContactUsPage
          onNavigateHome={() => handleNavigate("home")}
          onNavigateCategories={() => handleNavigate("categories")}
        />
      ) : currentPage === "track-order" ? (
        <TrackOrderPage
          onNavigateHome={() => handleNavigate("home")}
          onNavigateContact={() => handleNavigate("contact")}
        />
      ) : currentPage === "account" ? (
        <AccountPage
          onNavigateHome={() => handleNavigate("home")}
          onSelectProduct={handleSelectProduct}
        />
      ) : currentPage === "about" ? (
        <AboutUsPage
          onNavigateHome={() => handleNavigate("home")}
          onNavigateCollection={(catSlug) => handleNavigate("products", catSlug || "lbc-moto-navigation-radar")}
          onNavigateCategories={(grp) => handleNavigate("categories", grp)}
          onNavigateContact={() => handleNavigate("contact")}
        />
      ) : currentPage === "sos-terms" ? (
        <SosButtonTermsPage onNavigateHome={() => handleNavigate("home")} />
      ) : currentPage === "moto-maps-terms" ? (
        <MotoMapsTermsPage onNavigateHome={() => handleNavigate("home")} />
      ) : currentPage === "warranty-registration" ? (
        <WarrantyRegistrationPage onNavigateHome={() => handleNavigate("home")} />
      ) : currentPage === "privacy" ? (
        <PrivacyPolicyPage
          onNavigateHome={() => handleNavigate("home")}
          onNavigateTerms={() => handleNavigate("terms")}
          onNavigateRefund={() => handleNavigate("refund")}
        />
      ) : currentPage === "terms" ? (
        <TermsConditionsPage
          onNavigateHome={() => handleNavigate("home")}
          onNavigatePrivacy={() => handleNavigate("privacy")}
          onNavigateRefund={() => handleNavigate("refund")}
        />
      ) : currentPage === "refund" ? (
        <RefundPolicyPage
          onNavigateHome={() => handleNavigate("home")}
          onNavigatePrivacy={() => handleNavigate("privacy")}
          onNavigateTerms={() => handleNavigate("terms")}
        />
      ) : currentPage === "not-found" ? (
        <NotFoundPage
          onNavigateHome={() => handleNavigate("home")}
          onNavigateCategories={() => handleNavigate("categories")}
        />
      ) : (
        <HomePage
          onNavigateCategories={() => handleNavigate("categories")}
          onNavigateCollection={(catSlug) => handleNavigate("products", catSlug)}
          onSelectProduct={handleSelectProduct}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <AppContent />
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
