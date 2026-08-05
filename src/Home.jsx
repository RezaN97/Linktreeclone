

const Home =  () => {

    // Data dummy profil
    const profileData = {
        name: "Reza Nur Arifin",
        bio: "Software Engineer & Content Creator",
        avatar: <img src="/profile.png" alt="Profile Avatar" /> // Ganti dengan path ke fotomu
    }

    // Struktur data link (Nantinya diambil dari database)
    const linksData = [
        {
        id: 1,
        title: "Showcase TikTok Saya",
        url: " https://vt.tokopedia.com/t/ZS9hxnecMgDhJ-8bjUA/", // Ganti dengan username asli
        icon: "🎵", 
        },
        {
        id: 2,
        title: "Toko Shopee Saya",
        url: "https://collshp.com/rezarekomen", // Ganti dengan link toko/affiliate
        icon: "🛒",
        },
        {
        id: 3,
        title: "Booking Antrean Barbershop",
        url: "https://domain-project-kamu.com",
        icon: "✂️",
        }
    ]


  return (
    /* Background utama */
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4 font-sans">
      
      {/* Container utama (Mobile Layout) */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden min-h-[800px] border border-gray-200">
        
        {/* Header / Profile Section */}
        <div className="flex flex-col items-center pt-12 pb-6 px-6">
          <img
            src={profileData.avatar}
            alt="Profile Avatar"
            className="w-24 h-24 rounded-full shadow-md object-cover mb-4 border-2 border-white"
          />
          <h1 className="text-2xl font-bold text-gray-800">{profileData.name}</h1>
          <p className="text-gray-500 mt-2 text-center">{profileData.bio}</p>
        </div>

        {/* Links Section */}
        <div className="px-6 flex flex-col gap-4">
          {linksData.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank" // Membuka link di tab/jendela baru
              rel="noopener noreferrer" // Keamanan untuk mencegah tabhijacking
              className="relative flex items-center justify-center w-full py-4 px-6 bg-white border-2 border-gray-200 rounded-xl text-gray-800 font-semibold transition-all hover:bg-gray-50 hover:border-blue-500 hover:scale-[1.02] active:scale-[0.98] shadow-sm"
            >
              {/* Ikon diposisikan absolut di sebelah kiri */}
              <span className="absolute left-6 text-xl">{link.icon}</span>
              {/* Teks berada di tengah */}
              <span className="text-center w-full pr-6">{link.title}</span>
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 pb-8 text-center">
          <p className="text-xs text-gray-400 font-semibold tracking-wide">
            POWERED BY CLONETREE
          </p>
        </div>

      </div>
    </div>
  );
};

export default Home;
    
