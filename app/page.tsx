"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="hero flex items-center gap-4">
        <Image 
    src="/ftrereimut.jpg" 
    alt="Profil Rere" 
    width={115} 
    height={115} 
    className="rounded-full shadow-lg"/>
        <div>
          <h1 className="text-xl font-bold">Stevi Rere Maulildia</h1>

          <div className="btns flex gap-2 mt-2">
            <Link href="/about" className="btn">
              Tentang
            </Link>
            <Link href="/projects" className="btn">
              Proyek
            </Link>
          </div>
        </div>
      </div>

      <div className="grid mt-6 gap-4">
        <div className="card p-4 rounded-lg shadow-md">
          <h3 className="font-semibold">Kenapa coding?</h3>
          <p>
            karena coding itu bisa mengubah ide sederhana jadi sesuatu yang nyata
            dan berguna. selain itu, aku juga ingin punya skill yang bisa dipakai
            untuk karier masa depan, bikin aplikasi sendiri, dan bahkan bantu orang
            lain lewat teknologi.
          </p>
        </div>

        <div className="card p-4 rounded-lg shadow-md">
          <h3 className="font-semibold">Target 2025</h3>
          <p>memperdalam skill di next.js, react, dan flutter.</p>
        </div>
      </div>
    </motion.section>
  );
}
