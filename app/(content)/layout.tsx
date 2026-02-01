import NavBar from "@/components/layout/nav-bar";
import Link from "next/link";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <NavBar>
        <Link href="/" draggable="false">
          <button>Home</button>
        </Link>
        <Link href="/news" draggable="false">
          {" "}
          <button>News</button>
        </Link>
        <Link href="/archive" draggable="false">
          <button>Archive</button>
        </Link>
      </NavBar>
        {children}
    </>
  );
}
