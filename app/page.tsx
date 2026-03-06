import Image from "next/image";
import Text from "./components/Text";
import Banner from "./components/Banner";
import ProductSection from "./components/Product";
import ProductCarousel from "./components/ProductCarousel";



export default function Home() {
  const products = [
    { id: 1, name: "Fellow Opus", price: "1.492", image: "/coffeebanner.png" },
    { id: 2, name: "VST Basket 18G", price: "352", image: "/coffeebanner.png" },
    { id: 3, name: "Milk Pitcher 500ml", price: "112", image: "/coffeebanner.png" },
    { id: 4, name: "Milk Pitcher 1L", price: "130", image: "/coffeebanner.png" },
    { id: 5, name: "Comandante Grinder", price: "1.600", image: "/coffeebanner.png" },
  ];
  
  
  return (
    <>
    
    <div className="flex flex-col min-h-screen  w-full items-center justify-center bg-zinc-50 font-sans">
    <Banner />
    <ProductSection />
    </div>
    </>
  );
}
