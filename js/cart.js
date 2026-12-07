// Panier partagé par toutes les pages : liste d'identifiants de pièces dans localStorage.
// Chaque pièce vintage est unique, donc quantité 1 et pas de doublon.
// À charger après products.js.
{
  const KEY = 'derzo-cart';
  const SHOP_DOMAIN = /^[a-z0-9][a-z0-9-]*\.myshopify\.com$/;
  const VARIANT_ID = /^\d+$/;

  // localStorage peut contenir n'importe quoi : on ne garde que des pièces du catalogue.
  const load = () => {
    try {
      const ids = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(ids) ? [...new Set(ids.filter((id) => typeof id === 'string' && DERZO.getProduct(id)))] : [];
    } catch {
      return [];
    }
  };

  let items = load();

  const paintCount = () => {
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(items.length);
      el.hidden = items.length === 0;
    });
    document.querySelectorAll('[data-cart-link]').forEach((el) => {
      el.setAttribute('aria-label', items.length ? `Panier, ${items.length} pièce${items.length > 1 ? 's' : ''}` : 'Panier vide');
    });
  };

  const save = (next) => {
    items = next;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      // Stockage bloqué (navigation privée stricte) : le panier vit seulement sur cette page.
    }
    paintCount();
    document.dispatchEvent(new CustomEvent('cart:change'));
  };

  // Lien de paiement Shopify pour tout le panier, ou null tant que la boutique n'est pas configurée.
  const checkoutUrl = () => {
    if (!items.length || !SHOP_DOMAIN.test(DERZO.shopDomain)) return null;
    const variants = items.map((id) => DERZO.getProduct(id).variantId);
    if (!variants.every((v) => VARIANT_ID.test(v))) return null;
    return `https://${DERZO.shopDomain}/cart/${variants.map((v) => `${v}:1`).join(',')}`;
  };

  window.DERZO_CART = Object.freeze({
    items: () => [...items],
    has: (id) => items.includes(id),
    add: (id) => { if (DERZO.getProduct(id) && !items.includes(id)) save([...items, id]); },
    remove: (id) => save(items.filter((x) => x !== id)),
    total: () => items.reduce((sum, id) => sum + DERZO.getProduct(id).price, 0),
    checkoutUrl,
  });

  // Garde le compteur juste si le panier change dans un autre onglet.
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return;
    items = load();
    paintCount();
    document.dispatchEvent(new CustomEvent('cart:change'));
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintCount);
  else paintCount();
}
