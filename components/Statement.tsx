import React from 'react';

const Statement: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#0a0a0a] py-32 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.3] text-gray-600">
          <span className="text-white">Dark House Photography</span>, established in <span className="text-white">2020</span>, is Nanded's expert studio. 
          We specialize in capturing <span className="italic text-white hover-trigger transition-colors duration-300">timeless memories</span> through 
          weddings, cinematic teasers, maternity shoots, and <span className="text-white hover-trigger transition-colors duration-300">drone photography</span>.
        </p>
        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            {[
                { title: "Heart & Art", desc: "Founded by Mr. Kiran Khandekar, we focus on capturing your story with heart and art, from candid moments to grand celebrations." },
                { title: "Wide Expertise", desc: "Our services range from destination weddings and pre-weddings to specialized maternity, baby showers, and model shoots." },
                { title: "High Quality", desc: "We provide high-quality visuals, cinematic teasers, and even free outfit options for select packages like maternity shoots." }
            ].map((item) => (
                <div key={item.title} className="border-t border-white/20 pt-6">
                    <h4 className="text-sm uppercase tracking-widest mb-4">{item.title}</h4>
                    <p className="text-gray-400 font-light leading-relaxed">{item.desc}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Statement;