import './MainLayout.css';

export default function MainLayout({ children }) {
  return (
    <div className="layout">
      <main className="layout-main">{children}</main>
      <footer className="layout-footer">
        <div className="container footer-inner">
          <p>© 2026 Nazib Riasat. All rights reserved.</p>
          <p className="footer-sub">Built with React + Vite</p>
        </div>
      </footer>
    </div>
  );
}
