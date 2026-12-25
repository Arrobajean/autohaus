import { Outlet } from "react-router-dom";
import DemoNotice from "@/components/DemoNotice";
import Footer from "./Footer";
import Header from "./Header";

export default function PublicLayout() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
      <DemoNotice business="AutoHaus" />
    </>
  );
}
