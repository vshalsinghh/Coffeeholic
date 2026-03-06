import React from "react";
import Image from "next/image";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <section className="flex flex-col md:flex-row items-center gap-8 mb-16">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              About Us
            </h1>
            <p className="text-gray-600 text-lg md:text-xl">
              We bring you the perfect cup of coffee with our easy pourover
              solutions. Enjoy the rich flavors of carefully sourced Arabica and
              Robusta beans, roasted to perfection.
            </p>
          </div>
          <div className="md:w-1/2">
            <Image
              src="/pourover.png" // replace with your image in /public
              alt="Pourover Coffee"
              width={500}
              height={400}
              className="rounded-lg shadow-lg object-cover"
            />
          </div>
        </section>

        {/* Our Coffee Section */}
        <section className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Arabica Coffee</h2>
            <p className="text-gray-600 mb-4">
              Arabica beans are known for their smooth, mild flavor and subtle
              sweetness. Perfect for those who love a refined, aromatic cup.
            </p>
            <Image
              src="/coffeeholic arabica.png"
              alt="Arabica Coffee Beans"
              width={400}
              height={250}
              className="rounded-lg object-cover"
            />
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Robusta Coffee</h2>
            <p className="text-gray-600 mb-4">
              Robusta beans deliver a stronger, more robust flavor with higher
              caffeine content. Ideal for those who enjoy a bold cup.
            </p>
            <Image
              src="/robusta mix.png"
              alt="Robusta Coffee Beans"
              width={400}
              height={250}
              className="rounded-lg object-cover"
            />
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-[#0f0f0f] text-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Easy pourover solutions for the perfect cup at home.</li>
            <li>Carefully sourced Arabica & Robusta beans.</li>
            <li>Freshly roasted for maximum flavor and aroma.</li>
            <li>Committed to sustainable and ethical sourcing.</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default About;