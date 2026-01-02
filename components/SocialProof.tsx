import React from 'react';

export const SocialProof: React.FC = () => {
  const brands = [
    { name: "Bobshop", desc: "Ecommerce" },
    { name: "Haarband", desc: "Premium Retail" },
    { name: "LuxeLiving", desc: "Interior" },
    { name: "VelvetSkin", desc: "Beauty" }
  ];

  return (
    <section className="py-12 bg-dark-900 border-b border-white/5">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm text-gray-600 uppercase tracking-widest mb-8">
          Ausgewählte Partner
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-40 hover:opacity-100 transition-opacity duration-500">
          {brands.map((brand, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center cursor-default">
              <h3 className="text-xl md:text-2xl font-serif font-bold text-white">
                {brand.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};