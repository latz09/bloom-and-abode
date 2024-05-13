import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <main
      className={`grid place-items-center h-screen bg-orange-200 ${inter.className}`}

    >
      <div className="grid place-items-center">
      {/* <h4 className="text-xl lg:text-2xl mb-6 opacity-70">Hello, World!</h4> */}
      <h1 className="text-4xl lg:text-6xl mb-3 font-bold">Bloom and Abode</h1>
      <p className="text-2xl lg:text-3xl opacity-70">Coming Soon!</p>
      </div>
     
    </main>
  );
}
