import React from 'react'

function Blog() {

    const posts = [
    {
      category: "Design Tips",
      title: "How to Use Green in your Space",
      img: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?q=80&w=600&auto=format&fit=crop"
    },
    {
      category: "Organization",
      title: "10 Amazing Hacks for Keeping your Closet Tidy",
      img: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?q=80&w=600&auto=format&fit=crop"
    },
    {
      category: "Design",
      title: "Should You Add a Double Island to your Kitchen?",
      img: "https://hips.hearstapps.com/hmg-prod/images/medfield-012-2-1663855773.jpg?crop=0.998xw:1.00xh;0.00160xw,0&resize=640:*"
    }
  ];
  return (
    <section id='blog' className="bg-white py-24 px-6 md:px-12">
      <div className="text-center mb-16">
        <p className="font-serif italic text-black mb-2 text-lg">read the latest</p>
        <h2 className="text-5xl font-hipporiAntique tracking-widest uppercase font-medium">The Blog</h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post, idx) => (
          <div key={idx} className="group cursor-pointer">
            <div className="aspect-square overflow-hidden mb-6">
              <img 
                src={post.img} 
                alt={post.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="text-xs font-alexandria tracking-widest uppercase mb-2">{post.category}</div>
            <h3 className="font-spectral text-lg md:text-2xl leading-snug font-medium">{post.title}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Blog