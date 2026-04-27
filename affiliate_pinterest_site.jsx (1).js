export default function AffiliatePinterestSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-white text-gray-800 font-sans">
      <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <h1 className="text-4xl font-extrabold bg-gradient-to-r from-pink-500 to-rose-400 bg-clip-text text-transparent">Luxé Finds by Jyoti ✨</h1>
          <nav className="space-x-6 text-lg font-medium">
            <a href="#home" className="hover:text-pink-500">Home</a>
            <a href="#blog" className="hover:text-pink-500">Blog</a>
            <a href="#shop" className="hover:text-pink-500">Shop</a>
            <a href="#about" className="hover:text-pink-500">About</a>
          </nav>
        </div>
      </header>

      <section id="home" className="text-center py-28 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#f9a8d4,_transparent_40%),radial-gradient(circle_at_bottom_left,_#fda4af,_transparent_40%)]"></div>
        <h2 className="text-6xl font-extrabold mb-4 relative z-10">Luxury Aesthetic Finds 💎</h2>
        <p className="text-2xl mb-8 relative z-10 text-gray-600">Curated beauty, study & room decor essentials for girls.</p>
        <button className="bg-gradient-to-r from-pink-500 to-rose-400 text-white px-10 py-4 rounded-full shadow-xl hover:scale-105 transition">Shop the Look</button>
      </section>

      <section id="blog" className="max-w-6xl mx-auto py-20 px-6">
        <h3 className="text-4xl font-bold mb-10 text-center">Trending Blogs ✨</h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            '10 Luxury Desk Decor Ideas',
            'Best Cute Stationery Finds',
            'Glow-Up Essentials Under ₹999'
          ].map((item) => (
            <div key={item} className="bg-white/90 backdrop-blur-lg p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition">
              <div className="h-40 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100 mb-4"></div>
              <h4 className="text-xl font-semibold">{item}</h4>
            </div>
          ))}
        </div>
      </section>

      <section id="shop" className="py-20 px-6 bg-gradient-to-r from-rose-50 to-pink-50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-10 text-center">Fashion & Shop Recommendations 👗🛍️</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {['Luxury Study Lamp', 'Skincare Kit', 'Aesthetic Pens', 'Room Decor', 'Trendy Dresses', 'Cute Tops', 'Luxury Handbags', 'Stylish Heels'].map((product) => (
              <div key={product} className="bg-white p-5 rounded-3xl shadow-lg hover:shadow-2xl hover:scale-105 transition text-center">
                <div className="h-40 bg-gradient-to-br from-pink-100 to-rose-100 rounded-2xl mb-4"></div>
                <h4 className="font-semibold text-lg">{product}</h4>
                <button className="mt-4 bg-gradient-to-r from-pink-500 to-rose-400 text-white px-5 py-2 rounded-full">Buy Now</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="max-w-4xl mx-auto py-20 px-6 text-center">
        <h3 className="text-4xl font-bold mb-4">About Me 💕</h3>
        <p className="text-xl text-gray-600">Hi! I’m Jyoti. I share luxurious aesthetic finds, beauty must-haves, and dreamy study essentials ✨</p>
      </section>
    </div>
  );
}
