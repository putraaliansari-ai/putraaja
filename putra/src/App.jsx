import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Teh Original",
    category: "Teh",
    price: 5000,
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
    description: "Teh manis segar dengan rasa klasik."
  },
  {
    id: 2,
    name: "Teh Lemon",
    category: "Teh",
    price: 8000,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
    description: "Perpaduan teh dan lemon yang menyegarkan."
  },
  {
    id: 3,
    name: "Teh Jeruk",
    category: "Teh",
    price: 8000,
    image:
      "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?auto=format&fit=crop&w=600&q=80",
    description: "Teh dengan rasa jeruk yang manis."
  },
  {
    id: 4,
    name: "Teh Lychee",
    category: "Teh",
    price: 10000,
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80",
    description: "Teh lychee dengan rasa buah yang segar."
  },
  {
    id: 5,
    name: "Milk Tea",
    category: "Milk Tea",
    price: 10000,
    image:
      "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80",
    description: "Teh susu creamy dan lembut."
  },
  {
    id: 6,
    name: "Brown Sugar Milk Tea",
    category: "Milk Tea",
    price: 13000,
    image:
      "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80",
    description: "Milk tea dengan brown sugar yang nikmat."
  },
  {
    id: 7,
    name: "Thai Tea",
    category: "Milk Tea",
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1523920290228-4f321a939b4c?auto=format&fit=crop&w=600&q=80",
    description: "Thai tea creamy dengan rasa khas."
  },
  {
    id: 8,
    name: "Matcha Tea",
    category: "Special",
    price: 13000,
    image:
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80",
    description: "Matcha premium dengan rasa lembut."
  },
  {
    id: 9,
    name: "Teh Strawberry",
    category: "Special",
    price: 10000,
    image:
      "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80",
    description: "Teh strawberry manis dan menyegarkan."
  },
  {
    id: 10,
    name: "Teh Mangga",
    category: "Special",
    price: 10000,
    image:
      "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=600&q=80",
    description: "Teh mangga dengan rasa buah yang kuat."
  },
  {
    id: 11,
    name: "Roti Bakar",
    category: "Snack",
    price: 8000,
    image:
      "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=600&q=80",
    description: "Roti bakar renyah dengan topping pilihan."
  },
  {
    id: 12,
    name: "Kentang Goreng",
    category: "Snack",
    price: 10000,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
    description: "Kentang goreng crispy dan gurih."
  }
];

function App() {
  const [category, setCategory] = useState("Semua");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [search, setSearch] = useState("");

  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(number);
  };

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    setCartOpen(true);
  };

  const increase = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      category === "Semua" || product.category === category;

    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  const checkout = () => {
    if (cart.length === 0) {
      alert("Keranjang masih kosong!");
      return;
    }

    const detailPesanan = cart
      .map(
        (item) =>
          `• ${item.name} x${item.quantity} = ${formatRupiah(
            item.price * item.quantity
          )}`
      )
      .join("\n");

    const message = `Halo Teh Idaman 👋

Saya ingin memesan:

${detailPesanan}

Total: ${formatRupiah(totalPrice)}

Terima kasih 🙏`;

    const nomorWhatsApp = "6281234567890";

    window.open(
      `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand">
          <div className="brand-icon">🍵</div>

          <div>
            <h2>Teh Idaman</h2>
            <span>Segarnya Bikin Idaman</span>
          </div>
        </a>

        <nav>
          <a href="#home">Beranda</a>
          <a href="#menu">Menu</a>
          <a href="#promo">Promo</a>
          <a href="#about">Tentang Kami</a>
          <a href="#contact">Kontak</a>
        </nav>

        <button
          className="cart-btn"
          onClick={() => setCartOpen(true)}
        >
          🛒 Keranjang

          {totalItems > 0 && (
            <b>{totalItems}</b>
          )}
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-text">
          <span className="tag">
            🌿 MINUMAN SEGAR & BERKUALITAS
          </span>

          <h1>
            Nikmati Segarnya
            <strong>Teh Idaman</strong>
          </h1>

          <p>
            Teh Idaman menghadirkan berbagai pilihan minuman
            teh segar dengan bahan berkualitas dan rasa terbaik.
          </p>

          <div className="hero-buttons">
            <a href="#menu" className="btn-primary">
              Lihat Menu →
            </a>

            <a href="#about" className="btn-outline">
              Tentang Kami
            </a>
          </div>

          <div className="hero-features">
            <div>
              <span>🌿</span>
              <p>
                <b>100%</b>
                Bahan Berkualitas
              </p>
            </div>

            <div>
              <span>💰</span>
              <p>
                <b>Harga</b>
                Terjangkau
              </p>
            </div>

            <div>
              <span>❤️</span>
              <p>
                <b>Rasa</b>
                Terbaik
              </p>
            </div>

            <div>
              <span>⚡</span>
              <p>
                <b>Pelayanan</b>
                Cepat
              </p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="circle"></div>

          <div className="drink drink-one">
            <div>🍋</div>
            <span>🧋</span>
          </div>

          <div className="drink drink-two">
            <span>🍵</span>
          </div>

          <div className="drink drink-three">
            <span>🧋</span>
          </div>

          <div className="leaf leaf-one">🌿</div>
          <div className="leaf leaf-two">🌿</div>
        </div>
      </section>

      {/* MENU */}
      <section className="menu-section" id="menu">
        <div className="section-heading">
          <span>OUR MENU</span>
          <h2>Menu Favorit Kami</h2>
          <p>
            Pilih minuman favoritmu dan nikmati kesegarannya.
          </p>
        </div>

        <div className="search-box">
          🔎
          <input
            type="text"
            placeholder="Cari menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="categories">
          {[
            "Semua",
            "Teh",
            "Milk Tea",
            "Special",
            "Snack"
          ].map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="products">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img
                  src={product.image}
                  alt={product.name}
                />

                <span className="heart">♡</span>
              </div>

              <div className="product-info">
                <small>{product.category}</small>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="product-bottom">
                  <strong>
                    {formatRupiah(product.price)}
                  </strong>

                  <button
                    onClick={() => addToCart(product)}
                  >
                    + Tambah
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="not-found">
            😢
            <h3>Menu tidak ditemukan</h3>
            <p>Coba cari menu lainnya.</p>
          </div>
        )}
      </section>

      {/* PROMO */}
      <section className="promo" id="promo">
        <div>
          <span>🔥 PROMO SPESIAL</span>

          <h2>
            BELI 2 GRATIS 1
            <br />
            TEH ORIGINAL
          </h2>

          <p>
            Nikmati kesegaran Teh Idaman bersama
            teman-temanmu.
          </p>

          <a href="#menu">
            Pesan Sekarang →
          </a>
        </div>

        <div className="promo-drink">
          🧋
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="about-picture">
          <div>
            🍵
          </div>

          <span>
            Sejak 2026
          </span>
        </div>

        <div className="about-text">
          <span>TENTANG TEH IDAMAN</span>

          <h2>
            Bukan Sekadar Teh,
            <br />
            Tapi Teman Setiap Hari
          </h2>

          <p>
            Teh Idaman adalah UMKM minuman yang
            menghadirkan berbagai pilihan teh segar
            dengan harga terjangkau.
          </p>

          <p>
            Kami menggunakan bahan berkualitas dan
            selalu menjaga rasa agar pelanggan
            mendapatkan pengalaman terbaik.
          </p>

          <div className="check-list">
            <p>✓ Bahan berkualitas</p>
            <p>✓ Harga terjangkau</p>
            <p>✓ Banyak pilihan rasa</p>
            <p>✓ Pelayanan ramah</p>
          </div>
        </div>
      </section>

      {/* TESTIMONI */}
      <section className="testimonials">
        <div className="section-heading">
          <span>TESTIMONI</span>
          <h2>Apa Kata Pelanggan?</h2>
        </div>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            <div className="stars">
              ★★★★★
            </div>

            <p>
              "Tehnya enak banget dan harganya
              terjangkau. Cocok buat nongkrong."
            </p>

            <b>Andi</b>
            <small>Pelanggan</small>
          </div>

          <div className="testimonial-card">
            <div className="stars">
              ★★★★★
            </div>

            <p>
              "Milk tea favorit saya. Rasanya
              creamy dan tidak terlalu manis."
            </p>

            <b>Rina</b>
            <small>Pelanggan</small>
          </div>

          <div className="testimonial-card">
            <div className="stars">
              ★★★★★
            </div>

            <p>
              "Pelayanannya cepat dan banyak
              pilihan minuman. Recommended!"
            </p>

            <b>Dimas</b>
            <small>Pelanggan</small>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div>
          <span>HUBUNGI KAMI</span>

          <h2>
            Yuk, Nikmati
            <br />
            Teh Idaman!
          </h2>

          <p>
            Datang langsung ke outlet kami atau
            pesan melalui WhatsApp.
          </p>
        </div>

        <div className="contact-info">
          <div>
            <span>📍</span>
            <p>
              <b>Alamat</b>
              Jl. Kenangan No. 123,
              Yogyakarta
            </p>
          </div>

          <div>
            <span>📞</span>
            <p>
              <b>WhatsApp</b>
              0812-3456-7890
            </p>
          </div>

          <div>
            <span>🕐</span>
            <p>
              <b>Jam Operasional</b>
              Setiap Hari · 09.00 - 21.00 WIB
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">
          🍵 <b>Teh Idaman</b>
        </div>

        <p>
          Segarnya Bikin Idaman.
        </p>

        <div className="footer-links">
          <a href="#home">Beranda</a>
          <a href="#menu">Menu</a>
          <a href="#promo">Promo</a>
          <a href="#about">Tentang</a>
          <a href="#contact">Kontak</a>
        </div>

        <hr />

        <small>
          © 2026 Teh Idaman. Semua Hak Dilindungi.
        </small>
      </footer>

      {/* CART */}
      {cartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-header">
              <h2>Keranjang Belanja</h2>

              <button
                onClick={() => setCartOpen(false)}
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div>🛒</div>

                <h3>Keranjang Kosong</h3>

                <p>
                  Yuk pilih minuman favoritmu!
                </p>

                <button
                  onClick={() => {
                    setCartOpen(false);

                    document
                      .getElementById("menu")
                      .scrollIntoView({
                        behavior: "smooth"
                      });
                  }}
                >
                  Lihat Menu
                </button>
              </div>
            ) : (
              <>
                <div className="cart-list">
                  {cart.map((item) => (
                    <div
                      className="cart-item"
                      key={item.id}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="cart-item-detail">
                        <h3>{item.name}</h3>

                        <strong>
                          {formatRupiah(item.price)}
                        </strong>

                        <div className="quantity">
                          <button
                            onClick={() =>
                              decrease(item.id)
                            }
                          >
                            −
                          </button>

                          <span>
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              increase(item.id)
                            }
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        className="delete"
                        onClick={() =>
                          removeItem(item.id)
                        }
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div>
                    <span>Total Item</span>
                    <b>{totalItems}</b>
                  </div>

                  <div>
                    <span>Total Harga</span>
                    <b>
                      {formatRupiah(totalPrice)}
                    </b>
                  </div>
                </div>

                <button
                  className="checkout"
                  onClick={checkout}
                >
                  💬 Pesan via WhatsApp
                </button>

                <button
                  className="continue"
                  onClick={() => setCartOpen(false)}
                >
                  Lanjut Belanja
                </button>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;