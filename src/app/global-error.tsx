"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="id">
      <body
        style={{
          margin: 0,
          background: "#031008",
          color: "#3DFF8F",
          fontFamily: "monospace",
          padding: "48px 24px",
        }}
      >
        <main style={{ maxWidth: "720px", marginInline: "auto" }}>
          <p style={{ color: "#1FA05C", fontSize: "13px" }}>
            SYSTEM FAULT / RUNTIME
          </p>
          <h1 style={{ color: "#C4FFDD", fontSize: "48px", margin: "12px 0" }}>
            Terjadi gangguan sistem
          </h1>
          <p style={{ color: "#C4FFDD", lineHeight: 1.7 }}>
            Halaman gagal dimuat dengan normal. Muat ulang sesi untuk mencoba
            kembali.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "20px",
              minHeight: "44px",
              padding: "10px 18px",
              border: "1px solid #3DFF8F",
              background: "transparent",
              color: "#3DFF8F",
              cursor: "pointer",
            }}
          >
            Muat ulang tampilan
          </button>
        </main>
      </body>
    </html>
  );
}
