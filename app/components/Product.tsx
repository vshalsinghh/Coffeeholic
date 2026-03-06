"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const products = [
    {
        id: 1,
        name: "100% Arabica",
        desc: "Smooth and aromatic with rich, balanced flavor.",
        image: "/coffeeholic arabica.png",
    },
    {
        id: 2,
        name: "Arabica–Robusta Blend",
        desc: "Strong and bold with a fuller body and rich crema.",
        image: "/robusta mix.png",
    }
];
export default function ProductSection() {
    return (
        <section className="py-20 px-6 bg-gray-50">
            <div className="max-w-7xl mx-auto">

                <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
                    Our Coffee Collection
                </h2>

                <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-2xl shadow-md overflow-hidden"
                        >
                            <Image
                                src={product.image}
                                alt={product.name}
                                width={600}
                                height={400}
                                className="w-full h-64 object-cover"
                            />

                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-900">
                                    {product.name}
                                </h3>
                                <p className="mt-2 text-gray-600 text-sm">
                                    {product.desc}
                                </p>

                                <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
                                    View Product
                                </button>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}