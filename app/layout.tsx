import "./globals.css";
import Link from "next/link";
export const metadata = {
  title: "Nabil App Store",
  description: "Discover and download Android apps published by Nabil App Store.",
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>
    <header className="topbar"><Link className="brand" href="/"><span className="brandmark">N</span><span>Nabil <b>App Store</b></span></Link>
      <nav><Link href="/">Explore</Link><Link className="navadmin" href="/admin">Admin</Link></nav>
    </header>
    <main className="shell">{children}</main>
    <footer>© {new Date().getFullYear()} Nabil App Store · Download responsibly.</footer>
  </body></html>;
}
