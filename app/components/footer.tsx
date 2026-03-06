export default function Footer() {
    return (
      <footer className="bg-[#0f0f0f] text-white w-full">
        <div className="max-w-7xl mx-auto px-6 py-24">
          
          {/* Big Brand Section */}
          <div className="flex flex-col items-center text-center">
            
            <h2 className="text-6xl md:text-8xl font-extrabold tracking-tight">
              COFFEEHOLIC
            </h2>
  
            <p className="mt-6 text-2xl md:text-3xl text-amber-400 font-semibold">
              Good Roast. No Bullshit.
            </p>
  
            <p className="mt-8 max-w-2xl text-gray-400 text-lg">
              Crafted for people who take their coffee seriously.
              No gimmicks. No compromises. Just bold flavor.
            </p>
  
          </div>
  
          {/* Divider */}
          <div className="mt-20 border-t border-white/10"></div>
  
          {/* Bottom Row */}
          <div className="mt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm gap-4">
            
            <p>
              © {new Date().getFullYear()} Coffieeholic. All rights reserved.
            </p>
  
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">
                Instagram
              </a>
              <a href="#" className="hover:text-white transition">
                Twitter
              </a>
              <a href="#" className="hover:text-white transition">
                Contact
              </a>
            </div>
  
          </div>
        </div>
      </footer>
    );
  }