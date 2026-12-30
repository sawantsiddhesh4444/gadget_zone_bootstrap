// ===== Gadget Zone — shared data & helpers =====

const PRODUCTS = [
  { id: 1, name: "Galaxy S24 Ultra", category: "Smartphones", price: 129999, spec: "6.8\" QHD+ AMOLED, 200MP camera, Snapdragon 8 Gen 3", img: "image/galaxy-s24-ultra.jpg" },
  { id: 2, name: "iPhone 15 Pro", category: "Smartphones", price: 134900, spec: "6.1\" Super Retina XDR, A17 Pro chip, Titanium body", img: "image/iphone-15-pro.jpg" },
  { id: 3, name: "Pixel 8 Pro", category: "Smartphones", price: 106999, spec: "6.7\" LTPO OLED, Google Tensor G3, AI camera", img: "image/pixel-8-pro.jpg" },
  { id: 4, name: "MacBook Air M3", category: "Laptops", price: 114900, spec: "13.6\" Liquid Retina, Apple M3 chip, 18hr battery", img: "image/macbook-air-m3.jpg" },
  { id: 5, name: "ThinkPad X1 Carbon", category: "Laptops", price: 149990, spec: "14\" 2.8K OLED, Intel Core Ultra 7, 1.09kg", img: "image/thinkpad-x1-carbon.jpg" },
  { id: 6, name: "Dell XPS 14", category: "Laptops", price: 159990, spec: "14.5\" 3.2K OLED touch, RTX graphics, CNC aluminium", img: "image/dell-xps-14.jpg" },
  { id: 7, name: "Sony WH-1000XM5", category: "Audio", price: 29990, spec: "Industry-leading ANC, 30hr battery, Hi-Res audio", img: "image/sony-wh1000xm5.jpg" },
  { id: 8, name: "AirPods Pro 2", category: "Audio", price: 24900, spec: "Adaptive ANC, USB-C, Spatial Audio", img: "image/airpods-pro-2.jpg" },
  { id: 9, name: "JBL Charge 5", category: "Audio", price: 14999, spec: "Portable speaker, 20hr playtime, IP67 waterproof", img: "image/jbl-charge-5.jpg" },
  { id: 10, name: "Apple Watch Ultra 2", category: "Wearables", price: 89900, spec: "49mm titanium case, dual GPS, 36hr battery", img: "image/apple-watch-ultra-2.jpg" },
  { id: 11, name: "Galaxy Watch 6", category: "Wearables", price: 27999, spec: "44mm AMOLED, Wear OS, ECG & sleep tracking", img: "image/galaxy-watch-6.jpg" },
  { id: 12, name: "Mi Band 8 Pro", category: "Wearables", price: 3999, spec: "1.74\" AMOLED, AMOLED always-on, 150 modes", img: "image/mi-band-8-pro.jpg" }
];

const formatINR = n => "₹" + n.toLocaleString("en-IN");

// ===== Cart (localStorage) =====
const getCart = () => JSON.parse(localStorage.getItem("gz_cart") || "[]");
const saveCart = cart => {
  localStorage.setItem("gz_cart", JSON.stringify(cart));
  updateCartBadge();
};

function addToCart(id) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) item.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart(cart);
  updateCartBadge();
}

// ===== Cart count badge in navbar =====
function updateCartBadge() {
  const count = getCart().reduce((sum, i) => sum + i.qty, 0);
  document.querySelectorAll(".cart-count").forEach(badge => {
    badge.textContent = count;
    badge.style.display = count > 0 ? "inline-block" : "none";
  });
}

// ===== Shared footer (injected on every page) =====
const SITE_FOOTER = `
<footer class="site-footer text-secondary pt-5 pb-3 mt-5" id="site-footer">
  <div class="container">
    <div class="row g-4">
      <div class="col-lg-4">
        <h5 class="text-white fw-bold mb-2"><i class="bi bi-cpu-fill text-info me-2"></i>Gadget Zone</h5>
        <p class="small mb-0">Your one-stop shop for next-gen smartphones, laptops, audio gear and wearables — genuine products, honest prices.</p>
      </div>
      <div class="col-6 col-lg-2">
        <h6 class="footer-heading">Quick Links</h6>
        <ul class="list-unstyled small">
          <li class="mb-2"><a href="index.html" class="footer-link">Home</a></li>
          <li class="mb-2"><a href="product.html" class="footer-link">Products</a></li>
          <li class="mb-2"><a href="contact.html" class="footer-link">Contact Us</a></li>
        </ul>
      </div>
      <div class="col-6 col-lg-2">
        <h6 class="footer-heading">Account</h6>
        <ul class="list-unstyled small">
          <li class="mb-2"><a href="cart.html" class="footer-link">Cart</a></li>
          <li class="mb-2"><a href="checkout.html" class="footer-link">Checkout</a></li>
          <li class="mb-2"><a href="login.html" class="footer-link">Login</a></li>
          <li class="mb-2"><a href="register.html" class="footer-link">Register</a></li>
        </ul>
      </div>
      <div class="col-lg-4">
        <h6 class="footer-heading">Get in Touch</h6>
        <p class="small mb-1"><i class="bi bi-geo-alt text-info me-2"></i>Linking Road, Bandra West, Mumbai</p>
        <p class="small mb-1"><i class="bi bi-envelope text-info me-2"></i>support@gadgetzone.demo</p>
        <p class="small mb-0"><i class="bi bi-telephone text-info me-2"></i>+91 22 4000 1234</p>
      </div>
    </div>
    <hr class="border-secondary my-4">
    <p class="text-center small mb-0">&copy; 2026 Gadget Zone. All rights reserved.</p>
  </div>
</footer>`;

// ===== Page enhancements =====
document.addEventListener("DOMContentLoaded", function () {
  updateCartBadge();

  // Inject shared footer once
  if (!document.getElementById("site-footer")) {
    document.body.insertAdjacentHTML("beforeend", SITE_FOOTER);
  }

  // Scroll-reveal for cards
  var revealTargets = document.querySelectorAll(
    ".product-card, .category-card, .feature-card, .contact-info-card"
  );
  if (revealTargets.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  // Back to top button
  var btn = document.createElement("a");
  btn.href = "#";
  btn.className = "back-to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
  document.body.appendChild(btn);

  window.addEventListener("scroll", function () {
    btn.classList.toggle("show", window.scrollY > 400);
  });

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
