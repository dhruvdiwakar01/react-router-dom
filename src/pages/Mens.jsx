const Men = () => {
  return (
    <div className="bg-black text-white px-6 md:px-16 py-20">
      <h1 className="text-4xl font-bold text-center mb-12">
        Men’s Wear
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-zinc-900 p-6 rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1520975916090-3105956dac38?w=600&auto=format&fit=crop"
            alt="Men Casual"
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Casual Wear</h3>
          <p className="text-gray-400">
            Comfortable and stylish outfits for everyday use.
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1618886614638-80e3c103d31a?w=600&auto=format&fit=crop"
            alt="Men Formal"
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Formal Wear</h3>
          <p className="text-gray-400">
            Sharp and elegant looks for professional settings.
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&auto=format&fit=crop"
            alt="Men Jackets"
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold mb-2">Jackets</h3>
          <p className="text-gray-400">
            Trendy outerwear for all seasons.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Men;
