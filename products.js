/**
 * PUTAR — Sumber Data Tunggal Produk
 * Kartu produk (produk.html), detail produk (produk-detail.html), dan keranjang (keranjang.html)
 * membaca data dari array PUTAR_PRODUCTS di bawah ini.
 */

const PUTAR_PRODUCTS = [
  {
    id: "jam-tangan",
    // TODO: ubah nama produk jika owner menginginkan nama lain
    name: "PUTAR Jam Tangan",
    category: "Jam Tangan",
    price: 300000,
    image: "assets/produk-3/foto-01.jpg",
    alt: "PUTAR Jam Tangan berbahan tutup botol plastik daur ulang di atas meja kayu bersama tutup botol dan cacahan plastik",
    gallery: [
      "assets/produk-3/foto-01.jpg",
      "assets/produk-3/foto-02.jpg",
      "assets/produk-3/foto-03.jpg",
      "assets/produk-3/foto-04.jpg",
      "assets/produk-3/foto-05.jpg",
      "assets/produk-3/foto-06.jpg",
      "assets/produk-3/foto-07.jpg",
      "assets/produk-3/foto-08.jpg",
      "assets/produk-3/foto-09.jpg",
      "assets/produk-3/foto-10.jpg"
    ],
    story: "Casing dan strap jam ini terbuat dari tutup botol plastik bekas yang dikumpulkan, dicacah, lalu dicetak menjadi bentuk baru.",
    // TODO: isi nilai spesifikasi asli pada kolom "-"
    specs: [
      { label: "Ukuran Casing", value: "-" }, // TODO
      { label: "Jenis Mesin Jam", value: "-" }, // TODO
      { label: "Tahan Air", value: "-" }, // TODO
      { label: "Warna", value: "-" } // TODO
    ]
  },
  {
    id: "buku",
    // TODO: ubah nama produk jika owner menginginkan nama lain
    name: "PUTAR Buku",
    category: "Buku",
    price: 50000,
    image: "assets/produk-2/foto-01.jpg",
    alt: "PUTAR Buku catatan spiral dengan sampul bermotif marble ungu lembut",
    gallery: [
      "assets/produk-2/foto-01.jpg",
      "assets/produk-2/foto-02.jpg",
      "assets/produk-2/foto-03.jpg"
    ],
    // TODO: owner konfirmasi bahan dan cerita produk ini
    story: "Buku catatan harian PUTAR dengan sampul bermotif unik untuk menemani aktivitas menulis dan mencatat ide sehari-hari.",
    // TODO: isi nilai spesifikasi asli pada kolom "-"
    specs: [
      { label: "Ukuran", value: "-" }, // TODO
      { label: "Jumlah Halaman", value: "-" }, // TODO
      { label: "Bahan Sampul", value: "-" }, // TODO
      { label: "Warna", value: "-" } // TODO
    ]
  },
  {
    id: "lanyard",
    // TODO: ubah nama produk jika owner menginginkan nama lain
    name: "PUTAR Lanyard",
    category: "Lanyard",
    price: 55000,
    image: "assets/produk-1/foto-01.jpg",
    alt: "PUTAR Lanyard dan card holder bermotif marble dengan tali hitam dan kemasan berstiker PUTAR",
    gallery: [
      "assets/produk-1/foto-01.jpg",
      "assets/produk-1/foto-02.jpg",
      "assets/produk-1/foto-03.jpg",
      "assets/produk-1/foto-04.jpg",
      "assets/produk-1/foto-05.jpg"
    ],
    // TODO: owner konfirmasi bahan dan cerita produk ini
    story: "Lanyard dan tempat kartu praktis PUTAR yang dirancang untuk membawa kartu identitas atau kartu akses harian dengan rapi.",
    // TODO: isi nilai spesifikasi asli pada kolom "-"
    specs: [
      { label: "Panjang", value: "-" }, // TODO
      { label: "Lebar", value: "-" }, // TODO
      { label: "Bahan", value: "-" }, // TODO
      { label: "Warna", value: "-" } // TODO
    ]
  },
  {
    id: "manik-manik",
    // TODO: ubah nama produk jika owner menginginkan nama lain
    name: "PUTAR Manik-manik",
    category: "Manik-manik",
    price: 20000,
    image: "assets/produk-4/foto-01.jpg",
    alt: "PUTAR Manik-manik berbentuk kupu-kupu warna kuning, hijau, dan biru di atas kartu kemasan PUTAR",
    gallery: [
      "assets/produk-4/foto-01.jpg"
    ],
    // TODO: owner konfirmasi bahan dan cerita produk ini
    story: "Set manik-manik dekoratif PUTAR dengan motif warna-warni yang dapat dikreasikan untuk berbagai aksesori dan kerajinan tangan.",
    // TODO: isi nilai spesifikasi asli pada kolom "-"
    specs: [
      { label: "Ukuran", value: "-" }, // TODO
      { label: "Jumlah per Paket", value: "-" }, // TODO
      { label: "Bahan", value: "-" }, // TODO
      { label: "Warna", value: "-" } // TODO
    ]
  }
];
