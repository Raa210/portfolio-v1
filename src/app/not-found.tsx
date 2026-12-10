import Link from "next/link";

export default function NotFound() {
  return (
    <main className="content-width" style={{ paddingBlock: "96px" }}>
      <p className="section-index">ERR / 404</p>
      <h1
        style={{
          fontFamily: "var(--display)",
          fontSize: "clamp(64px, 14vw, 120px)",
          lineHeight: 0.9,
          color: "var(--hi)",
          margin: "18px 0",
        }}
      >
        404
      </h1>
      <p className="lead" style={{ marginBottom: "28px" }}>
        Berkas atau halaman yang Anda cari tidak ditemukan di arsip terminal
        ini.
      </p>
      <Link className="contact-link" href="/">
        Kembali ke beranda terminal
      </Link>
    </main>
  );
}
