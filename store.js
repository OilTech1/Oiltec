const products = [
  {
    id: 'royal-oil',
    title: 'زيت رويال',
    price: 85,
    image: 'https://oiltecegypt.com/wp-content/uploads/2026/03/photo-1.jpg',
    description: 'زيت طعام فاخر يتميز بطعم ورائحة مثالية للطهي. متوفر بأحجام متعددة في عبوات صفراء مميزة.'
  },
  {
    id: 'maysor-oil',
    title: 'زيت ميسور',
    price: 75,
    image: 'https://oiltecegypt.com/wp-content/uploads/2026/03/WebsiteArtboard-6-2.png',
    description: 'زيت طبخ مكرر عالي الجودة ومناسب لكافة تطبيقات الطهي والقلي.'
  },
  {
    id: 'zayta-oil',
    title: 'زيت خليط زيتا',
    price: 70,
    image: 'https://oiltecegypt.com/wp-content/uploads/2026/03/WebsiteArtboard-5-2.png',
    description: 'زيت طبخ خليط ممتاز (فول الصويا - عباد الشمس) مثالي للطهي وإعداد الطعام. مطابق للمواصفات الفنية.'
  },
  {
    id: 'royal-ghee',
    title: 'سمن رويال',
    price: 120,
    image: 'https://oiltecegypt.com/wp-content/uploads/2026/03/WebsiteArtboard-20-1-1.png',
    description: 'سمن نباتي فاخر بطعم ورائحة غنية، مثالي لتطبيقات المخابز والحلويات.'
  },
  {
    id: 'palmina-shortening',
    title: 'شورتنينج بالمينا',
    price: 110,
    image: 'https://oiltecegypt.com/wp-content/uploads/2026/03/WebsiteArtboard-9-1-1.png',
    description: 'شورتنينج نخيل احترافي للمخابز التجارية والمعجنات وتطبيقات القلي العميق.'
  },
  {
    id: 'cocoa-butter',
    title: 'بدائل زبدة الكاكاو',
    price: 150,
    image: 'https://oiltecegypt.com/wp-content/uploads/2026/03/WebsiteArtboard-13-1-1.png',
    description: 'بدائل زبدة كاكاو فاخرة لصناعات الحلويات ومستحضرات التجميل بخصائص ذوبان ممتازة.'
  },
  {
    id: 'fine-soap',
    title: 'صابون فاين',
    price: 15,
    image: 'https://oiltecegypt.com/wp-content/uploads/2026/03/WebsiteArtboard-17-1-1.png',
    description: 'صابون تواليت فاخر بعطر مميز وتركيبة لطيفة للعناية الشخصية اليومية.'
  },
  {
    id: 'asala-soap',
    title: 'صابون أصالة',
    price: 12,
    image: 'https://oiltecegypt.com/wp-content/uploads/2026/03/WebsiteArtboard-18-1-1.png',
    description: 'صابون استحمام تقليدي بألوان وعطور متعددة لتنظيف الجسم بالكامل والانتعاش.'
  },
  {
    id: 'laundry-soap',
    title: 'صابون غسيل',
    price: 10,
    image: 'https://oiltecegypt.com/wp-content/uploads/2026/03/WebsiteArtboard-19-1-1.png',
    description: 'صابون غسيل فعال في إزالة الدهون وترك الأطباق نظيفة ولامعة.'
  }
];

class Store {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem('cart')) || [];
    this.init();
  }

  init() {
    this.updateCartUI();
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
    this.updateCartUI();
  }

  addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = this.cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.cart.push({ ...product, quantity });
    }

    this.saveCart();

    // Optional: show a small toast or visual feedback
    const btn = document.querySelector(`button[data-product="${productId}"]`);
    if (btn) {
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fa-solid fa-check"></i> تمت الإضافة';
      btn.classList.add('bg-green-600');
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.classList.remove('bg-green-600');
      }, 1500);
    }
  }

  removeFromCart(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
  }

  updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    const item = this.cart.find(item => item.id === productId);
    if (item) {
      item.quantity = quantity;
      this.saveCart();
    }
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  getCartTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getCartCount() {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  updateCartUI() {
    // Update badge in header if it exists
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getCartCount();

    badges.forEach(badge => {
      badge.textContent = count;
      if (count > 0) {
        badge.classList.remove('hidden');
      } else {
        badge.classList.add('hidden');
      }
    });

    // If on checkout page, render order summary
    if (window.location.pathname.includes('checkout.html')) {
      this.renderCheckout();
    }
  }

  renderCheckout() {
    const orderSummary = document.getElementById('orderSummary');
    if (!orderSummary) return;

    if (this.cart.length === 0) {
      orderSummary.innerHTML = `
        <div class="text-center py-8">
          <i class="fa-solid fa-cart-shopping text-4xl text-[var(--muted)] mb-4"></i>
          <p class="text-[var(--muted)]">سلة المشتريات فارغة</p>
          <a href="shop.html" class="mt-4 inline-block rounded-full bg-[var(--primary)] px-6 py-2 font-bold text-white transition hover:bg-[var(--primary-dark)]">العودة للمتجر</a>
        </div>
      `;
      const btn = document.getElementById('placeOrderBtn');
      if (btn) btn.disabled = true;
      return;
    }

    let html = '<ul class="divide-y divide-[var(--border)]">';
    this.cart.forEach(item => {
      html += `
        <li class="flex items-center py-4">
          <img src="${item.image}" alt="${item.title}" class="h-16 w-16 rounded-xl border border-[var(--border)] object-contain p-1" />
          <div class="ml-4 flex-1 rtl:ml-0 rtl:mr-4">
            <h4 class="font-bold">${item.title}</h4>
            <p class="text-sm text-[var(--muted)]">${item.price} ج.م × ${item.quantity}</p>
          </div>
          <div class="font-bold text-[var(--primary)]">${item.price * item.quantity} ج.م</div>
          <button onclick="store.removeFromCart('${item.id}')" class="ml-4 text-red-500 hover:text-red-700 rtl:ml-0 rtl:mr-4">
            <i class="fa-solid fa-trash"></i>
          </button>
        </li>
      `;
    });
    html += '</ul>';

    const total = this.getCartTotal();
    html += `
      <div class="mt-6 border-t border-[var(--border)] pt-4">
        <div class="flex justify-between font-bold text-lg">
          <span>الإجمالي:</span>
          <span class="text-[var(--primary)]">${total} ج.م</span>
        </div>
      </div>
    `;

    orderSummary.innerHTML = html;
    const btn = document.getElementById('placeOrderBtn');
    if (btn) btn.disabled = false;
  }
}

// Initialize store
const store = new Store();
