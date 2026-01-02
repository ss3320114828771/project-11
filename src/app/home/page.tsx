import React from 'react'

const page = () => {
  return (
    <div>
        <figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/as.jpeg" alt="" width="384" height="512"/><section className="bg-gradient-to-r from-indigo-600 to-purple-700 py-16">
  <div className="max-w-7xl mx-auto px-6 text-center">

    {/* Dua Heading */}
    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
      لا إله إلا أنت سبحانك إني كنت من الظالمين
    </h2>

    {/* Dua Meaning / Description */}
    <p className="text-indigo-100 text-lg mb-12 max-w-3xl mx-auto">
      A powerful Islamic dua seeking forgiveness and acknowledging one’s mistakes. 
      Reciting this dua brings peace and spiritual healing.
    </p>

    {/* Images Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
        alt="Nature 1"
        className="w-full h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition"
      />

      <img
        src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        alt="Nature 2"
        className="w-full h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition"
      />

      <img
        src="https://images.unsplash.com/photo-1493244040629-496f6d136cc3"
        alt="Nature 3"
        className="w-full h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition"
      />

      <img
        src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
        alt="Nature 4"
        className="w-full h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition"
      />

      <img
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
        alt="Nature 5"
        className="w-full h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition"
      />

      <img
        src="https://images.unsplash.com/photo-1444044205806-38f3ed106c10"
        alt="Nature 6"
        className="w-full h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition"
      />

    </div>
  </div>
</section>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “Tailwind CSS is the only framework that I've seen scale
        on large teams. It’s easy to customize, adapts to any design,
        and the build size is tiny.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
        Sarah Dayan
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff Engineer, Algolia
      </div>
    </figcaption>
  </div>
</figure>
    </div>
  )
}

export default page