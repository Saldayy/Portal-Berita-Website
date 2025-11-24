import Footer from './Footer.jsx';

// Komponen pembungkus untuk heading yang bisa diklik
const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="hover:underline cursor-pointer" {...props}>
    {children}
  </a>
);
export default function TeknoPage() {
  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", fontFamily: "sans-serif" }}>
      <div className="w-full flex justify-center pt-10">
        <div className="w-[1200px] text-left">
          <h1
            className="font-bold uppercase text-left"
            style={{
              fontSize: 36,
              letterSpacing: 0,
              marginBottom: 36,
              marginTop: 0,
              lineHeight: 1.05,
              paddingLeft: 42,
            }}
          >
           Tekno
          </h1>

          {/* Main Grid */}
          <div
            className="grid grid-cols-5 gap-8"
            style={{ paddingLeft: 42 }}
          >
            {/* Main Big News */}
            <div className="col-span-3 flex flex-col">
              <img
                src="https://asset.kompas.com/crops/Tb__psFISYpgqitFXC2bJmFwrh8=/109x0:942x555/1200x800/data/photo/2025/06/09/684684ce84ef9.jpg"
                alt=""
                className="w-full h-[400px] object-cover mb-4"
              />
              {/* Jadikan judul klik-able */}
              <a href="#" className="hover:underline cursor-pointer w-fit">
                <h2 className="text-2xl font-bold mb-2">
                 Bill Atkinson, Insinyur Legendaris Apple Meninggal Dunia
                </h2>
              </a>
              <div className="text-base text-gray-300 mb-2">
               Bagi Apple, Atkinson merupakan sosok yang penting. Dia lah orang di balik program QuickDraw, software yang mendasari komputer Lisa dan Macintosh.
               </div>
              <div className="flex gap-4 items-center text-[15px] mb-8">
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>

              <div className="w-full flex flex-col mb-8">
                <img
                  src="https://asset.kompas.com/crops/eD4tuc9evuYDQQGWt2IxcrU9NdU=/503x73:3593x2133/1200x800/data/photo/2025/03/04/67c64c98bcfc8.jpg"
                  alt=""
                  className="w-full h-[400px] object-cover mb-4"
                />
                {/* Jadikan judul klik-able */}
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-xl mb-2">
                    Nubia Neo 3 dan Neo 3 GT 5G Jadi HP Gaming Resmi "Free Fire"
                  </div>
                </a>
                <div className="text-base text-gray-300 mb-2">
                 Lewat kerja sama ini, ponsel Nubia Neo 3 series, yakni Neo 3 5G "reguler" dan Neo 3 GT 5G, menjadi Official Co-Branded Gaming Smartphone untuk game Free Fire.
                </div>
                <div className="text-[#5ef015] text-[14px] mb-1">
                  <span className="text-xs text-gray-500">31 Mei 2025</span>
                </div>
              </div>
              {/* 2 column row DIHAPUS */}
            </div>

            {/* Side small news right */}
            <div
              className="col-span-2 grid grid-cols-2 gap-5"
              style={{ rowGap: "0px" }} // Semakin kecil, semakin "naik"
            >
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/eaMabf1UUqFQQT6lythBb0Ki8FY=/45x31:1027x685/1200x800/data/photo/2025/06/09/6846467907cf6.png"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   HP Vivo Y300c Resmi, Baterai 6.500 mAh Harga Rp 3 Jutaan
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/IdAn52limRQHonXpUw04TXgnNDg=/77x51:693x462/1200x800/data/photo/2020/02/02/5e3634e708e5a.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   iPhone dan iPad Ini Tidak Bisa Lagi Pakai Aplikasi YouTube Terbaru
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/DiAHN_ByTrj10hX2unql0ZAfDKc=/1x0:1000x666/1200x800/data/photo/2025/05/27/68350e15e3e9f.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   HP Android RedMagic 10S Pro Meluncur Global, Usung Chip Snapdragon 8 Elite Khusus
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/Mjqxsrz_2xwrun-uQ8t099PPhIc=/43x0:944x601/1200x800/data/photo/2025/06/04/684043a2ad3af.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   Spesifikasi dan Harga iQoo Z10 5G di Indonesia, mulai Rp 3 Jutaan
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/F8mHQv3EsgivzE-96bDAP3q-1K4=/0x0:4608x3072/1200x800/data/photo/2024/03/28/6604e78bc0c96.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                  Perbedaan Shutdown dan Sleep pada Laptop yang Perlu Diketahui
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/cxWNQWT6O3Air7mxCQ6Sqhqzr8U=/135x95:1095x735/1200x800/data/photo/2025/02/12/67ac48da60922.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                   7 Langkah Membersihkan Earphone TWS, Salah Cara Bisa Merusak Komponen
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
            </div>
          </div>

          {/* Top MORE TOP STORIES Section */}
          <div className="w-full flex justify-center py-10">
            {/* agar sejajar dengan Nusaraya, gunakan lebar dan padding yang sama */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-xl font-bold text-white mb-4">MORE TOP STORIES</h2>
              <div className="grid grid-cols-3 gap-6">
                {/* Main Highlight */}
                <div className="col-span-2">
                  <img
                    src="https://asset.kompas.com/crops/doEDyXgPuF9WgJdram1nYuIqKwo=/74x0:917x562/1200x800/data/photo/2025/03/12/67d12f4e68abe.jpeg"
                    alt=""
                    className="w-full h-auto object-cover mb-4"
                  />
                  <a
                    href="#"
                    tabIndex={-1}
                    className="group w-fit"
                    style={{ textDecoration: "none", cursor: "pointer" }}
                  >
                    <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:underline transition-all duration-150">
                     Apakah Perlu Sering Force Stop dan Membersihkan Cache Aplikasi? Ini Penjelasannya
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  Dengan kata lain, Force Stop seperti menekan tombol reset untuk aplikasi tersebut. Misalnya, jika aplikasi seperti Facebook atau Disney+ tiba-tiba tidak bisa dibuka, menekan Force Stop adalah salah satu cara paling cepat untuk mencoba memperbaikinya.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/vLFFMwc7DlOQz6JJxr4qK9LdAcY=/0x0:1028x685/1200x800/data/photo/2025/06/07/6843c8252928d.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                        OnePlus 13s Meluncur, Ponsel dengan Tombol Fisik OnePlus AI
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/r3PX9-rpCfZcy2OQbTufC6_nvec=/0x0:1000x667/1200x800/data/photo/2024/11/20/673d73e04a528.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                         Harga dan Spesifikasi Samsung Galaxy A16 5G, HP Android Terlaris di Dunia
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/iMs5O-jsMOxGf7hfPymlHrADpOw=/100x0:685x390/1200x800/data/photo/2014/02/05/0754332North-Korean-flag780x390.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                         Begini Wujud HP di Korea Utara, Screenshot Diam-diam dan Sensor Kata Sensitif
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/bY0L9hIxyyCeABwaBagwX_t4Xcw=/0x0:1080x720/1200x800/data/photo/2025/06/05/6841247b59a0f.png"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                         Amazfit Rilis Helio Strap, Smartband dengan Layar Tersembunyi
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                </div>

                {/* Middle MORE STORIES */}
                <div className="w-full py-10" style={{paddingLeft: 0, gridColumn: "1/-1"}}>
                  <div className="grid grid-cols-4 gap-6">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/fmmwgIf4znigTiAoEr5xD0-anSU=/56x0:956x600/1200x800/data/photo/2025/06/05/684133ae1b456.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Adu Spesifikasi iQoo Neo 10 dan Realme GT 7, HP Rp 7 Jutaan Baterai 7.000 mAh
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/IZdugDv-4ooiFczTUXuIkahTM9Q=/0x581:899x1180/1200x800/data/photo/2025/05/27/683581dbab41a.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Tabel Spesifikasi dan Harga Realme GT 7T di Indonesia
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/gEMh5WCmnKXHZv2PFWzkr46yGwA=/33x0:972x626/1200x800/data/photo/2025/06/05/6841a84f83df9.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Tabel Spesifikasi dan Harga iQoo Neo 10 di Indonesia
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/h4ktT44FFqw-nU4RxSMNLg2oBi0=/0x23:1280x877/1200x800/data/photo/2025/06/03/683eaf83ed86b.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Tabel Spesifikasi dan Harga Realme GT 7 di Indonesia
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/E-uyNAOFDDZKqMwO4WoJ7XTSKaU=/159x0:3615x2304/1200x800/data/photo/2025/06/04/68401e36e3b25.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Unboxing Motorola Edge 60 Fusion Indonesia, Isi Kemasan Lengkap Tanpa Plastik
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/4GvpLzzINJS4MjbAmWXTgTTjLp8=/247x122:1505x960/1200x800/data/photo/2023/12/21/6583cedb4ed50.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                       Bukan Karena Teknologi, Ini Alasan Harga Smartphone Bisa Meroket Tahun Ini
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/VmFGOAUk127SkSWTZvHa_S2WN1c=/92x0:919x551/1200x800/data/photo/2024/09/28/66f762a894503.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Spesifikasi dan Harga Terbaru Redmi Note 14 5G, Turun Rp 300 ribu
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/EU79T7X_Xwk8--AEWvCrApErf5k=/0x0:677x451/1200x800/data/photo/2025/06/05/684101b5e7b68.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Spesifikasi Advan X1, HP Gaming Murah Layar 120 Hz
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                  </div>
                </div>

                {/* Bottom MORE STROIES */}
                <div className="w-full py-10" style={{paddingLeft: 0, gridColumn: "1/-1"}}>
                  <div className="grid grid-cols-3 gap-6">
                    {/* Main news left */}
                    <div className="col-span-1 row-span-2">
                      <img
                        src="https://asset.kompas.com/crops/BHtVJ8hb0MNG0vZHSw5SIRnz6I4=/0x0:4128x2752/1200x800/data/photo/2025/06/04/683fd50c49c89.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                       Laptop Gaming Lenovo Legion Pro 7i 2025 Resmi Dijual di Indonesia, Ini Harganya <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                     Legion Pro 7i 2025 ditenagai prosesor Intel Core Ultra 9 275HX, salah satu chipset terkencang dari Intel untuk laptop gaming saat ini. Prosesor ini dipadukan dengan RAM hingga 64 GB DDR5-6400, serta penyimpanan super cepat hingga 2 TB SSD PCIe Gen 5.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/h4ktT44FFqw-nU4RxSMNLg2oBi0=/0x23:1280x877/1200x800/data/photo/2025/06/03/683eaf83ed86b.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          Fitur-fitur AI di Realme GT 7: Asisten Pribadi, Gaming, dan Fotografi
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/vH9b0aSNROajDc4zkiCSkZzi5c8=/0x0:1000x667/1200x800/data/photo/2025/06/04/683fec3c208f8.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          Vivo Y19s Pro Meluncur dengan Baterai 6.000 mAh, Siap Masuk Indonesia
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/AaHYwWVwlUBLpstycfNCPuSwHsY=/0x0:693x462/1200x800/data/photo/2025/06/04/684043a30662d.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          HP iQoo Z10 5G dan Neo 10 Resmi di Indonesia, Ini Harganya
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/ujheGjrBaMj4DKjCpw3gmJ2KDN0=/9x50:1749x1210/1200x800/data/photo/2025/06/04/683fa5385f111.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                            Lenovo Bikin "Controller" Game untuk Tablet Legion Y700, Jadi Mirip Steam Deck
                            </h4>
                          </HeadingLink>
                          <span className="text-xs text-gray-500">27 Mei 2025</span>
                        </div>
                        <div>
                          {/* Tambahan slot jika ingin menambah berita lagi */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Top More Update News Section */}
           <div className="w-full flex justify-center py-10">
          {/* agar sejajar dengan Nusaraya, gunakan lebar dan padding yang sama */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-xl font-bold text-white mb-4">MORE UPDATE NEWS</h2>
              <div className="grid grid-cols-3 gap-6">
                {/* Main Highlight */}
                <div className="col-span-2">
                  <img
                    src="https://asset.kompas.com/crops/Q_1b11hSMwZ2F_0BwyH2BQDDPQw=/1x0:739x492/1200x800/data/photo/2025/06/04/683fafa78e175.jpg"
                    alt=""
                    className="w-full h-auto object-cover mb-4"
                  />
                  <a
                    href="#"
                    tabIndex={-1}
                    className="group w-fit"
                    style={{ textDecoration: "none", cursor: "pointer" }}
                  >
                    <h3 className="text-lg font-bold text-white leading-snug mb-2 group-hover:underline transition-all duration-150">
                     Lenovo Rilis Watch S, Smartwatch Murah Berlayar Premium
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  Selain panel tersebut, smartwatch Lenovo ini juga mengunggulkan daya tahannya yang diklaim lama. Menurut Lenovo, arloji pintar ini bisa bertahan sampai 10 hari. 
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/aMAL-WQr3iLuXRH7eVJSZchjeng=/0x276:4000x2943/1200x800/data/photo/2025/05/26/68334d806cb2d.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                         7 Smartphone Ringan yang Dirilis pada 2025
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Jb-GL-ia_0omIc6Nsgs-2QTGN4o=/38x0:1095x705/1200x800/data/photo/2025/06/04/683fecd50b58c.jpg"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                        Kronologi Kasus Beli HP Vivo X200 Pro "Segel Baru", Ternyata Barang Bekas Pakai
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/8IUCGPg63W_VQSBJOx_b5dy3fbc=/0x0:1080x720/1200x800/data/photo/2025/05/14/68248cdddf394.png"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                         KPK Lelang HP iPhone dan Android Rampasan mulai Rp 600.000
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/B16B4I6Z_kjOuP3uXlwQKT0s3bA=/0x0:819x546/1200x800/data/photo/2025/06/09/684622bb30b09.png"
                        alt=""
                        className="w-full h-auto object-cover mb-2"
                      />
                      <a
                        href="#"
                        tabIndex={-1}
                        className="group w-fit"
                        style={{ textDecoration: "none", cursor: "pointer" }}
                      >
                        <h4 className="text-sm font-semibold text-white leading-snug group-hover:underline transition-all duration-150">
                         Microsoft Bikin Konsol Genggam Asus ROG Xbox Ally dan Xbox Ally X
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                </div>

                {/* Middle MORE STORIES */}
                <div className="w-full py-10" style={{paddingLeft: 0, gridColumn: "1/-1"}}>
                  <div className="grid grid-cols-4 gap-6">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/yazBxPx2HFzcuAbY-n73Bs0iVhs=/0x0:1200x800/1200x800/data/photo/2025/01/10/67812925e2c6a.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         WhatsApp Siapkan Fitur untuk Sembunyikan Nomor HP
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/bpyYCuNF6vb6sR6bS1vymzNrNKk=/226x144:1954x1296/1200x800/data/photo/2024/10/24/671a296679e85.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          5 Tips Pakai Google Drive buat Portofolio Online Lamar Kerja
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/ZNbogNj4yloljTo16wLWPU-uXUU=/0x0:5472x3648/1200x800/data/photo/2025/02/18/67b481b9e08b5.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Mengapa Pusing dan Mual saat Menggunakan HP di Mobil?
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/dEmotsywuWQ-DX5HOmCUiBjHRk4=/233x0:5672x3626/1200x800/data/photo/2025/04/16/67ff853995ba1.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Sudah Berapa Lama Pakai Kartu Telkomsel? Cek di Sini
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/7zsBwbzLreyse9s2mPzFyVqW8r8=/77x12:600x360/1200x800/data/photo/2024/03/15/65f3f72ec6105.jpeg"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        4 Cara Mengembalikan Chat WhatsApp yang Hilang Setelah Ganti HP
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/xoYwwG7Tf_WwchfTaOFu_uHUl_I=/159x699:1428x1546/1200x800/data/photo/2024/12/12/675aa84f78690.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        12 Istilah Internet Populer dan Artinya, dari Troll sampai Shadowban
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/UL8xZ3HpQfl62dGFdijgyMXbWaQ=/0x0:1200x800/1200x800/data/photo/2025/04/09/67f5fb2460114.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Apa Itu Quietly, Ini Arti dan Contohnya dalam Kalimat
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/HjyTINuLHa-85JJDpP-cvwH75zw=/187x80:1051x656/1200x800/data/photo/2020/06/09/5edf899db1da5.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Cara Melacak Nomor HP dengan Google Maps, Mudah dan Praktis
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                  </div>
                </div>

                {/* Bottom MORE STROIES */}
                <div className="w-full py-10" style={{paddingLeft: 0, gridColumn: "1/-1"}}>
                  <div className="grid grid-cols-3 gap-6">
                    {/* Main news left */}
                    <div className="col-span-1 row-span-2">
                      <img
                        src="https://asset.kompas.com/crops/xBI93maauOQUhgNbeoaWUeGa7vI=/0x0:1000x667/1200x800/data/photo/2025/05/27/6835a600ed818.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                        5 Tools AI biar CV Lebih Menarik di Mata Recruiter <br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       Memiliki CV yang menarik dan profesional merupakan langkah krusial untuk meningkatkan peluang lolos ke tahap seleksi berikutnya dalam proses rekrutmen.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/c_9tWWfG9TOBt8nTOckVPBDGmys=/159x699:1428x1546/1200x800/data/photo/2025/02/08/67a73fda58ecb.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          Bukan Cuma Swipe dan Like, FYP TikTok Sekarang Bisa Diatur Sendiri
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/brQb3OGutcX6-Iay6gqtZm5FNn8=/0x0:879x586/1200x800/data/photo/2025/06/03/683ebd6d811fc.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           GPU Gaming Nvidia Laris Lagi, Ternyata Bukan Buat Main Game
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/uGisazJiAbyn63Yw7LArCVHjwZU=/117x125:1010x720/1200x800/data/photo/2025/06/05/684142e469304.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          Google Mendadak Setop Fitur AI di Aplikasi Photos
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/GVms8noQrQiLm-E440xV4B-cq1g=/623x417:5615x3745/1200x800/data/photo/2025/03/18/67d936ef27011.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                             TikTok Rilis Fitur agar Konten FYP Lebih Relevan
                            </h4>
                          </HeadingLink>
                          <span className="text-xs text-gray-500">27 Mei 2025</span>
                        </div>
                        <div>
                          {/* Tambahan slot jika ingin menambah berita lagi */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
 
            {/* More To Explore Section */}
          <div className="w-full flex justify-center py-10">
            {/* Tambahkan style agar paddingLeft sama dengan More To Explore */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-2xl font-bold mb-6 text-white">MORE TO EXPLORE</h2>
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <img
                    src="https://asset.kompas.com/crops/ZehI0xY1JQv8vejBTK7tcoGDtxs=/142x27:1102x667/1200x800/data/photo/2025/06/06/684278acecf63.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                    Tablet Redmi Pad 2 Dirilis, Bawa Chip G100 Ultra dan Baterai 9.000 mAh
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">30 januari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/fmmwgIf4znigTiAoEr5xD0-anSU=/56x0:956x600/1200x800/data/photo/2025/06/05/684133ae1b456.png"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                   Adu Spesifikasi iQoo Neo 10 dan Realme GT 7, HP Rp 7 Jutaan Baterai 7.000 mAh
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Mei 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/Gr0L2r9bm-wc0PgWRl4IVEmkBsk=/732x0:8832x5400/1200x800/data/photo/2024/02/21/65d582113587d.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                    10 Cara Mengatasi WiFi Tidak Bisa Tersambung di Laptop dengan Mudah
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Februari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/68_wcXIpNjDoOa3fiR8Tj30vhx8=/0x0:1000x667/1200x800/data/photo/2025/05/26/6834522712a44.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     5 Aplikasi Scan Dokumen buat Kirim Berkas Lamaran Kerja
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">24 Mei 2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
       {/* Footer */}
      <Footer />
    </div>
  );
}