"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";

export default function About() {
  const [dark, setDark] = useState(false);

  const theme = {
    background: dark ? "#000000ff" : "#aba8baff", 
    text: dark ? "white" : "black",
    cardBg: dark ? "#aba8baff" : "white", 
    accent: dark ? "#4d4e51ff" : "#49484eff", 
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        padding: "40px 20px",
        maxWidth: 1000,
        margin: "0 auto",
        background: theme.background,
        color: theme.text,
        minHeight: "100vh",
      }}
    >
      <div style={{ textAlign: "right", marginBottom: 20 }}>
        <button
          onClick={() => setDark(!dark)}
          style={{
            padding: "6px 12px",
            borderRadius: 8,
            border: "1px solid",
            cursor: "pointer",
            background: "transparent",
            color: theme.text,
          }}
        >
          {dark ? "🌙 dark" : "☀ light"}
        </button>
      </div>

      <h1
        style={{
          textAlign: "center",
          color: theme.accent,
          marginBottom: 40,
        }}
      >
        About Me
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 20,
          alignItems: "center",
          background: theme.cardBg,
          padding: 20,
          borderRadius: 12,
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          marginBottom: 40,
        }}
      >
        <div>
          <h2 style={{ color: theme.accent }}>Biodata Rere</h2>
          <p>
            Haiii semuanya!!, aku Stevi rere maulidia, biasa dipanggil
            rere. Aku lahir di 26 maret 2008. Warna
            favoritku biru dan pink. Aku hobi memasak dan bersepedah
          </p>
        </div>

        <div style={{ textAlign: "center" }}>
          <Image
            src="/ftrereimut.jpg"
            alt="Profil Rere"
            width={210}
            height={250}
            style={{
              borderRadius: 12,
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          />
        </div>
      </div>

      {/* Hal yang disuka */}
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Hal yang aku suka
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 20,
          marginBottom: 40,
        }}
      >
        {[
          {
            title: "Coklat",
            desc: "Coklat bisa naikin mood aku lohh gaiss, segarnya Coklat bisa menenangkan hati.",
          },
          {
            title: "Memasak",
            desc: "Aku biasannya memasak membuat resep baru dengan kakak ku itu seru banget gaiss cobain deh",
          },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              background: theme.cardBg,
              padding: 20,
              borderRadius: 12,
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              color: theme.text,
            }}
          >
            <h3 style={{ marginBottom: 10 }}>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Hal yang aku tidak suka
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 20,
        }}
      >
        {[

          {
            title: "Cicak",
            desc: "jorok,cicak selalu bikin kaget kalo muncul,bikin geli jugaa",
          },
          {
            title: "Berenang",
            desc: "Aku gak suka berengang karena gabisa renang daan serem ",
          },
        ].map((item) => (
          <div
            key={item.title}
            style={{
              background: theme.cardBg,
              padding: 20,
              borderRadius: 12,
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              color: theme.text,
            }}
          >
            <h3 style={{ marginBottom: 10 }}>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}