/**
 * Carrinho de compras - localStorage
 * Preparado para integração futura com backend de pedidos.
 */

const CART_KEY = 'cnp_cart';
const COUPON_KEY = 'cnp_coupon';

// Cupons disponíveis (CONFIG: sincronizar com admin/backend)
const AVAILABLE_COUPONS = {
  'CODIGO10': { discount: 0.10, type: 'percent', active: true, description: '10% de desconto' },
  'PRIMEIRA20': { discount: 0.20, type: 'percent', active: true, description: '20% na primeira compra' },
  'DEV15': { discount: 15, type: 'fixed', active: true, description: 'R$ 15 de desconto' }
};

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
  window.dispatchEvent(new Event('cartUpdated'));
}

function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return false;

  const cart = getCart();
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.promoPrice ?? product.price,
      originalPrice: product.price,
      emoji: product.emoji,
      slug: product.slug,
      quantity: quantity
    });
  }

  saveCart(cart);
  return true;
}

function removeFromCart(productId) {
  let cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
}

function updateQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  if (quantity <= 0) {
    removeFromCart(productId);
  } else {
    item.quantity = quantity;
    saveCart(cart);
  }
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function getCartSubtotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getAppliedCoupon() {
  try {
    return JSON.parse(localStorage.getItem(COUPON_KEY));
  } catch {
    return null;
  }
}

function applyCoupon(code) {
  const upper = code.trim().toUpperCase();
  const coupon = AVAILABLE_COUPONS[upper];

  if (!coupon || !coupon.active) {
    return { success: false, message: 'Cupom inválido ou expirado.' };
  }

  localStorage.setItem(COUPON_KEY, JSON.stringify({ code: upper, ...coupon }));
  window.dispatchEvent(new Event('cartUpdated'));
  return { success: true, message: `Cupom ${upper} aplicado! ${coupon.description}` };
}

function removeCoupon() {
  localStorage.removeItem(COUPON_KEY);
  window.dispatchEvent(new Event('cartUpdated'));
}

function getDiscountAmount() {
  const coupon = getAppliedCoupon();
  if (!coupon) return 0;

  const subtotal = getCartSubtotal();
  if (coupon.type === 'percent') {
    return subtotal * coupon.discount;
  }
  return Math.min(coupon.discount, subtotal);
}

function getCartTotal() {
  return Math.max(0, getCartSubtotal() - getDiscountAmount());
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  localStorage.removeItem(COUPON_KEY);
  updateCartCount();
  window.dispatchEvent(new Event('cartUpdated'));
}

function updateCartCount() {
  const el = document.getElementById('cartCount');
  if (el) {
    const count = getCartCount();
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  }
}

// Init
document.addEventListener('DOMContentLoaded', updateCartCount);
