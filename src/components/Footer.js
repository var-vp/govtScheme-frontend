import React from "react";

function Footer() {
  return (
    <footer style={{ marginTop: 28, padding: 18, borderTop: "1px solid #eee" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
        <div>
          <strong>Contact Us</strong>
          <div>Email: info@govschemes.example</div>
          <div>Phone: +91 11 2345 6789</div>
        </div>

        <div style={{ textAlign: "right" }}>
          <strong>Follow</strong>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 6 }}>
            <a href="#" aria-label="facebook">Facebook</a>
            <a href="#" aria-label="twitter">Twitter</a>
            <a href="#" aria-label="youtube">YouTube</a>
            <a href="#" aria-label="instagram">Instagram</a>
          </div>
        </div>
      </div>
      <div style={{ marginTop: 12, fontSize: 12, color: "#666" }}>© {new Date().getFullYear()} Government Schemes Demo</div>
    </footer>
  );
}

export default Footer;
