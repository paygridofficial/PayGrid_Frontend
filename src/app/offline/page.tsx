export const metadata = {
  title: "You're offline | PayGrid",
  robots: { index: false },
};

// Inline styles only, so this page still looks right when no stylesheet can load offline.
export default function OfflinePage() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        padding: 24,
        textAlign: "center",
        background: "#F6F8F5",
        color: "#172B2B",
        fontFamily:
          "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icons/icon-192.png"
        alt=""
        width={72}
        height={72}
        style={{ borderRadius: 18 }}
      />
      <h1 style={{ margin: 0, fontSize: 26, color: "#174C4F" }}>
        You&apos;re offline
      </h1>
      <p style={{ margin: 0, maxWidth: 340, lineHeight: 1.6, color: "#3A4E4E" }}>
        PayGrid needs an internet connection to keep your payments and orders
        safe. Check your connection and try again.
      </p>
      {/* A plain link on purpose: it forces a full reload to retry the connection */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/"
        style={{
          marginTop: 8,
          padding: "13px 26px",
          borderRadius: 12,
          background: "#174C4F",
          color: "#FFFFFF",
          fontWeight: 700,
          textDecoration: "none",
        }}
      >
        Try again
      </a>
    </main>
  );
}
