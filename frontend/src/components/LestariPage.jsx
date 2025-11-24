import Footer from './Footer.jsx';

// Komponen pembungkus untuk heading yang bisa diklik
const HeadingLink = ({ href = "#", children, ...props }) => (
  <a href={href} className="hover:underline cursor-pointer" {...props}>
    {children}
  </a>
);
export default function LestariPage() {
  return (
    <div style={{ background: "#000", color: "#fff", minHeight: "100vh", fontFamily: "sans-serif" }}>
      {/* Konten utama, judul sejajar banner */}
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
           Lestari
          </h1>

          {/* Main Grid */}
          <div
            className="grid grid-cols-5 gap-8"
            style={{ paddingLeft: 42 }}
          >
            {/* Main Big News */}
            <div className="col-span-3 flex flex-col">
              <img
                src="https://asset.kompas.com/crops/ctZtwzz6KSwzzwaDK457dx-9lgo=/0x0:0x0/1200x800/data/photo/2025/06/27/685e8683c3f3b.jpg"
                alt=""
                className="w-full h-[400px] object-cover mb-4"
              />
              {/* Jadikan judul klik-able */}
              <a href="#" className="hover:underline cursor-pointer w-fit">
                <h2 className="text-2xl font-bold mb-2">
                  PT EPN Berencana Kembangkan Bahan Bakar Hidrogen Dump Truck
                </h2>
              </a>
              <div className="text-base text-gray-300 mb-2">
                PT Energia Prima Nusantara (EPN), anak perusahaan PT United Tractors Tbk, tengah bersiap mengembangkan bahan bakar hidrogen untuk dump truck.
              </div>
              <div className="flex gap-4 items-center text-[15px] mb-8">
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>

              <div className="w-full flex flex-col mb-8">
                <img
                  src="https://asset.kompas.com/crops/6-rV8sC2nfGzbpaERmCbqFxUg-E=/0x0:1239x826/1200x800/data/photo/2025/06/27/685e923046a25.png"
                  alt=""
                  className="w-full h-[400px] object-cover mb-4"
                />
                {/* Jadikan judul klik-able */}
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-xl mb-2">
                    Bank Mandiri Dukung Pesenggiri Festival 2025, Perkuat Ekonomi Kreatif dan UMKM Lampung
                  </div>
                </a>
                <div className="text-base text-gray-300 mb-2">
                  PT Bank Mandiri (Persero) Tbk secara resmi mendukung pelaksanaan Pesenggiri Festival 2025 yang telah berlangsung di Lampung Marriott Resort & Spa pada tanggal 20-21 Juni 2025.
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
                  src="https://asset.kompas.com/crops/8ucNjqhXAwElEFO-0HHidpL1fro=/0x36:1748x1201/1200x800/data/photo/2025/01/28/67988ec72dc24.png"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    PBB Dapat Tambahan 10 Persen Anggaran untuk Penanganan Iklim
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div className="mb-5">
                <img
                  src="https://asset.kompas.com/crops/WQqDVCqUjKj56U-_A7dyp0GDPoM=/439x0:5503x3376/1200x800/data/photo/2023/06/24/649662c242afd.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Tiga Komoditas Ini Bisa Menjadi Solusi untuk Pemanfaatan Lahan Suboptimal
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/l68dvLGL-8p9uDm3KOP05OyN6eQ=/24x10:330x214/1200x800/data/photo/2025/06/27/685e29e08b353.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Flora Langka Anggrek Biru Raja Ampat Perlu Perlindungan Serius
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/aHuRFdV4LxCVFC4XsJEp2B6H_HM=/0x70:1000x737/1200x800/data/photo/2025/02/10/67a992c80e3aa.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Studi Ungkap Konsumen Harapkan Bisnis Atasi Perubahan Iklim
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/x3VvoOxBx7VX1IIV_DvCS6hXKM8=/0x0:1614x1076/1200x800/data/photo/2025/06/26/685d53fbb1ad8.jpg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Presiden Prabowo Resmikan Proyek Energi Terbarukan di 15 Provinsi
                  </div>
                </a>
                <span className="text-xs text-gray-500">31 Mei 2025</span>
              </div>
              <div>
                <img
                  src="https://asset.kompas.com/crops/cilWkNTD2ZN0r-BWnSVRHihzFd4=/0x0:4032x2688/1200x800/data/photo/2025/06/24/685a2c3c8d57d.jpeg"
                  alt=""
                  className="w-full h-auto object-cover mb-2"
                />
                <a href="#" className="hover:underline cursor-pointer w-fit">
                  <div className="font-bold text-[15px] mb-1">
                    Mobil Listrik Terjangkau Aion UT Siap Debut di GIIAS 2025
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
                    src="https://asset.kompas.com/crops/ujPLHQbG5LRjEU_0yVi6ZZQiOik=/0x0:780x520/1200x800/data/photo/2025/06/27/685e7fba74159.jpeg"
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
                      Lewat Dukungan BRI, Casa Grata Buktikan Camilan UMKM Bisa Mendunia
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                   PT Bank Rakyat Indonesia (Persero) Tbk atau BRI terus memperkuat perannya dalam mendorong pelaku usaha mikro kecil dan menengah (UMKM) menembus pasar internasional.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/04uHMKoIAIOX_I9JeAsszTCM330=/0x0:780x520/1200x800/data/photo/2025/06/27/685e4a7a238c1.jpeg"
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
                         Dorong Sektor Produksi, BRI Salurkan KUR Rp 69,8 Triliun ke 8,3 Juta Debitur UMKM
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/rW-bGs1mKkmMj_PnRDRkwGKWagw=/157x0:1000x562/1200x800/data/photo/2023/10/12/6527b753ec2de.jpg"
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
                          Ekspor Minuman Naik Tajam, UMKM Punya Peluang Tembus Pasar Global
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/b4wY1lIAsFz31KxkbY6KOwoZVtg=/0x0:0x0/1200x800/data/photo/2025/06/13/684c2832e8ebc.jpg"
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
                          APINDO: UMKM Jangan Hanya Bertahan, Tapi Harus Berkelanjutan
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Kykww8mN8RJ95_0YoALxw5OO_Ow=/0x0:0x0/1200x800/data/photo/2025/04/23/68086fffd9f34.jpeg"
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
                          Dukung Usaha Digital, Kemenko PM Gandeng Google-Meta Luncurkan Program Pemberdayaan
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
                        src="https://asset.kompas.com/crops/jflVNiM8NxpMYXJKNBw3_q_EeGY=/66x0:1146x720/1200x800/data/photo/2025/06/25/685c0373c2da3.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Telur Penyu di Pulau Sangalaki Banyak yang Dicuri Lalu Dijual
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/hBl8PfWUQM8kKmDzteBCzVvHLbM=/28x81:986x720/1200x800/data/photo/2025/06/26/685d5085e8c33.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Pembagian Fungsi Hutan dalam Revisi UU Kehutanan Dinilai Sudah Tak Relevan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/MHeWr07rjtXUd5dDp3EJpJi47_E=/0x0:1350x900/1200x800/data/photo/2024/01/12/65a0d15cbec87.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          MIND ID Targetkan Penurunan Emisi 21,4 Persen pada 2030
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/j-PA1wfEv_BELjHXd6_k_b8oy14=/547x365:4925x3283/1200x800/data/photo/2020/04/23/5ea0f6b0d30df.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Membaca Data Kemiskinan lewat Kacamata Framing
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/hxN0TANcDzPmX4ZZEllTAO18qD4=/0x0:0x0/1200x800/data/photo/2025/01/25/6794db8090da4.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Solusi Iklim: Mahasiswa ITB Kembangkan Sistem Otomasi Budidaya Rumput Laut
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/KZh8Ira2-iQV07PYaA5EL3J_IIo=/0x0:0x0/1200x800/data/photo/2025/05/23/68300c7c62088.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                        Cegah Tabrakan dengan Hiu Paus, Kecepatan Pelayaran Perlu Diatur
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/RhQ4YymytZHFS8dfdLVNz_o8uB8=/0x407:900x1007/1200x800/data/photo/2025/01/14/67866ed1198bc.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Trenggiling Sembuhkan Lingkungan yang Sakit akibat Kebakaran Hutan
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/2zzFa_jyaY3SGDSrq9uRhlm8m_o=/0x0:0x0/1200x800/data/photo/2025/06/26/685ce18f96a00.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Digitalisasi MBG, Pertumbuhan Anak dan Alergi Dipantau lewat Teknologi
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
                        src="https://asset.kompas.com/crops/L-6fgnHS3B2-t9m2O10bpRZNuRA=/0x0:1370x913/1200x800/data/photo/2025/06/26/685d086f15828.png"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                        Terobosan Ilmiah, Ubin Jamur Bertekstur Kulit Gajah Solusi Pendingin Alami<br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                      Ilmuwan di Nanyang Technological University (NTU) di Singapura telah mengembangkan bahan bangunan baru yang menjanjikan untuk membantu mengurangi konsumsi energi di gedung.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/4o8Da_5VxbSA3IrBb4AAost1p6s=/0x0:0x0/1200x800/data/photo/2025/04/17/6800eb845214a.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Hollywood Beraksi, Desak Penyedia Dana Pensiun Lepas dari Investasi Energi Kotor
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/apHQw1NLEiheTLXeYuZGhdpEGBE=/0x0:0x0/1200x800/data/photo/2025/04/21/68062b559e4a3.jpeg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Ironi Energi: Emisi Pecahkan Rekor meskipun Energi Terbarukan Melonjak
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/IXgbyz5uB7BZszLL8mvqWs4VvCg=/0x54:599x454/1200x800/data/photo/2025/03/27/67e5642da7c3e.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           Riset Dampak Mikroplastik, Publik Bisa Terlibat lewat Citizen Science
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/z2iw-eC4zMEUPLRgtXCrx_OvB-Q=/0x0:0x0/1200x800/data/photo/2025/06/24/685a9e534b135.jpeg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              Dapat Pendanaan dari DBS, Adena Coffee Akan Siapkan Petani Hadapi EUDR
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

          {/* Top MORE TOP STORIES Section */}
           <div className="w-full flex justify-center py-10">
          {/* agar sejajar dengan Nusaraya, gunakan lebar dan padding yang sama */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-xl font-bold text-white mb-4">MORE UPDATE NEWS</h2>
              <div className="grid grid-cols-3 gap-6">
                {/* Main Highlight */}
                <div className="col-span-2">
                  <img
                    src="https://asset.kompas.com/crops/AQWqF8S0QeeaxIKAr-EBLQ1wt8A=/0x0:3402x2268/1200x800/data/photo/2025/06/19/6853fcfa15986.jpg"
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
                      Sederet Upaya Keberlanjutan Astra Group, Bangun PLTS hingga Kembangkan Bahan Bakar Hidrogen
                    </h3>
                  </a>
                  <p className="text-sm text-gray-300 leading-snug mb-2">
                  PT Energia Prima Nusantara (EPN), anak perusahaan PT United Tractors Tbk, menyebut telah memanfaatkan energi baru terbarukan (EBT) antara lain memasang PLTS, mengeksplorasi pembangkit geotermal, hingga mengembangkan bahan bakar hidrogen.
                  </p>
                  <span className="text-xs text-gray-500">26 Mei 2025</span>
                </div>

                {/* Secondary Stories */}
                <div className="grid grid-rows-2 gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/4o8Da_5VxbSA3IrBb4AAost1p6s=/0x0:0x0/1200x800/data/photo/2025/04/17/6800eb845214a.jpeg"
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
                          Perusahaan di Inggris Fokus Kurangi Emisi, Tapi Kurang Cepat Penuhi Target Global
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/umZb1ZhthdiAEv7gbwL9RjzsEDI=/0x0:5460x3640/1200x800/data/photo/2025/06/28/685f8c8604140.jpg"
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
                         Negara Terancam Tenggelam, Penduduk Tuvalu Daftar Visa Perubahan Iklim Australia
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/h12trJRrUcbm29wasuhImYJ6XaU=/0x0:0x0/1200x800/data/photo/2025/06/28/685f92bbe2d8c.jpg"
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
                         Ubuki, Manfaatkan Limbah Baju Pelindung Jadi Sepatu Ramah Lingkungan
                        </h4>
                      </a>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/oDEL8ntEqilNOMKanKxSe5xUUVM=/0x0:996x664/1200x800/data/photo/2025/03/22/67de420f7558c.jpg"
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
                          Dampak Krisis Iklim, 500 Spesies Burung Diperkirakan Punah dalam Satu Abad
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
                        src="https://asset.kompas.com/crops/kDguiGEhrahnIGvEUSt-RhMAveo=/0x0:1000x667/1200x800/data/photo/2023/10/19/6530e9e165d62.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Emiten Pengelolaan Limbah MHKI Tebar Dividen Rp 2,15 Per Saham
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">30 januari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/-DhIJY2rKId4Fl8fCd2o8AOBiyw=/0x0:780x520/1200x800/data/photo/2025/06/29/6860f8c3bc664.jpeg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Diberdayakan BRI, UMKM Kopi Asal Toraja Ini Bisa Ekspor dan Jadi Pemasok Coffee Shop di 5 Negara
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/oN6C_qXBwjHStWh8UsHvXsO6vjw=/0x0:993x662/1200x800/data/photo/2017/11/08/3159161596.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Ekonom Soroti Kepastian Hukum RI, Hambat Pertumbuhan Ekonomi dan Investasi
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">25 Februari 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/Hl6D0mXROiK5bR_QBWUmx0Kffos=/78x50:3903x2599/1200x800/data/photo/2025/06/12/684a1a2e7d154.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Wujudkan Pendidikan Dasar Gratis, Apa yang Dilakukan Pemerintah?
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">24 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/OnqCxXIxLh2WVbe2v5iNCalvt5E=/159x699:1428x1546/1200x800/data/photo/2024/12/17/6761000d855f8.png"
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Diskon Tarif Listrik 50 Persen Juni-Juli 2025 dan Cara Mengeceknya
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">28 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/8mmAvI6wYI9e-BS4f3KBiL6P3HU=/153x0:1164x674/1200x800/data/photo/2025/06/29/6860ac8db4e75.png"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                          Pesenggiri Festival 2025, Lestarikan Kearifan Lokal dan Seni Tapis Kuno Lampung
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">29 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/EoTBf6f3t8EXEeQAo9r8JtzkaLI=/0x0:6192x4128/1200x800/data/photo/2025/05/07/681ade9ee4480.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Begini Cara Produsen Kertas PaperOne Dukung Kemajuan Pendidikan di Provinsi Riau
                        </h4>
                      </HeadingLink>
                      <span className="text-xs text-gray-400">27 Mei 2025</span>
                    </div>
                    <div>
                      <img
                        src="https://asset.kompas.com/crops/PgJFlTSue3-vpin10Jn0o8L6AaI=/0x0:1620x1080/1200x800/data/photo/2025/03/06/67c97194ad82a.jpg"
                        alt=""
                        className="w-full h-[200px] object-cover mb-2"
                      />
                      <HeadingLink>
                        <h4 className="text-sm font-semibold text-white leading-snug">
                         Ramdani Basri: Fleksibilitas Skema KPBU Bantu Capai Target Logistik 8 Persen PDB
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
                        src="https://asset.kompas.com/crops/VMZUHpZyKeWLmAdYv9IJgtIN2HU=/0x0:780x520/1200x800/data/photo/2025/01/02/677608bf3dbdc.jpg"
                        alt=""
                        className="w-full h-[220px] object-cover mb-4"
                      />
                      <HeadingLink>
                        <h3 className="text-lg font-bold text-white leading-snug mb-2">
                         Atasi Masalah Sampah Plastik, PGN Gelar Edukasi Urban Farming untuk Warga Gunungpati Semarang<br />
                        </h3>
                      </HeadingLink>
                      <p className="text-sm text-gray-300 leading-snug mb-2">
                       Sampah plastik masih menjadi persoalan serius yang dihadapi berbagai negara, termasuk Indonesia. Indonesia sendiri berada di peringkat ke-5 sebagai negara penghasil sampah plastik terbesar di dunia. Posisi ini turun dari peringkat ke-2 pada 2018.
                      </p>
                      <span className="text-xs text-gray-500">27 Mei 2025</span>
                    </div>

                    {/* Top right news */}
                    <div className="col-span-2 flex gap-6 mb-4">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/cybJLrgoESUiYZbtKdrqm0zYL_Q=/0x0:5361x3574/1200x800/data/photo/2025/05/31/683a845ff212c.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           GEF Kucurkan Rp 683 Miliar untuk Program Konservasi Hutan Asia Tenggara-Pasifik
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/_kE07P4UR5So4lQ367JNT2V41CU=/0x48:1125x798/1200x800/data/photo/2024/09/14/66e524d9de9d2.png"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                          IESR: Potensi EBT di Jawa Tengah Capai 201 Gigawatt
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">27 Mei 2025</span>
                      </div>
                    </div>

                    {/* Bottom right news */}
                    <div className="col-span-2 flex gap-6">
                      <div className="w-1/2">
                        <img
                          src="https://asset.kompas.com/crops/cy38hg5yipkLK5u5vfqZ9SKYsXo=/0x0:1000x667/1200x800/data/photo/2025/06/25/685c1c17d17ca.jpg"
                          alt=""
                          className="w-full h-[200px] object-cover mb-2"
                        />
                        <HeadingLink>
                          <h4 className="text-sm font-semibold text-white leading-snug">
                           BLDF Serahkan Insinerator untuk Kelola Sampah Residu di Kudus
                          </h4>
                        </HeadingLink>
                        <span className="text-xs text-gray-500">26 Mei 2025</span>
                      </div>
                      <div className="w-1/2 flex flex-col gap-2">
                        <div>
                          <img
                            src="https://asset.kompas.com/crops/l5UAl7E9x6HxektXCgi_B_3L030=/0x164:1080x884/1200x800/data/photo/2025/06/25/685b88f9eeb4a.jpg"
                            alt=""
                            className="w-full h-[200px] object-cover mb-2"
                          />
                          <HeadingLink>
                            <h4 className="text-sm font-semibold text-white leading-snug">
                              DBS Indonesia Salurkan "Blended Financing" untuk Adena Coffee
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
 
            {/* Bola Section */}
          <div className="w-full flex justify-center py-10">
            {/* Tambahkan style agar paddingLeft sama dengan MORE TOP STORIES */}
            <div className="w-[1200px] text-left" style={{ paddingLeft: 42 }}>
              <h2 className="text-2xl font-bold mb-6 text-white">MORE TO EXPLORE</h2>
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <img
                    src="https://asset.kompas.com/crops/AQ3k1Y4KD7IHHrjovK4P0hWFS4U=/80x0:1160x720/1200x800/data/photo/2025/06/25/685c0105a7575.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Melihat Konservasi Penyu Pulau Sangalaki di Timur Kalimantan
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">30 januari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/7uE9kjoUZ7rCFhTjbNcaMa8ozj4=/0x0:1599x1066/1200x800/data/photo/2025/06/25/685c0a612c4c2.jpeg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Jangkau 399 Desa, Wahana Visi Indonesia Akhiri Program FinWASH4UC
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Mei 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/t4dhptJPTQduJRcBB0KLuwfNP8Q=/100x67:900x600/1200x800/data/photo/2024/03/23/65fe4e1b597da.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                     Wilayah Kayan Kalbar Kembangkan Komoditas Unggulan melalui Skema Perhutanan Sosial
                    </h4>
                  </HeadingLink>
                  <span className="text-xs text-gray-400">25 Februari 2025</span>
                </div>
                <div>
                  <img
                    src="https://asset.kompas.com/crops/6cYRMIsW1A5YvyX3rJoS9P79Nw8=/0x0:1500x1000/1200x800/data/photo/2024/06/27/667d148851f4c.jpg"
                    alt=""
                    className="w-full h-[200px] object-cover mb-2"
                  />
                  <HeadingLink>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      Polusi Udara Kian Parah, Pemerintah Didesak Terapkan Baku Mutu Nasional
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