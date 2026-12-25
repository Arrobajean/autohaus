import { Link } from "react-router-dom";
import PageTitle from "@/components/site/PageTitle";
import Seo from "@/components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="No encontrado · AutoHaus" description="Esta página no existe." />
      <div className="page">
        <PageTitle title="Aquí no hay nada">Puede que el coche ya se haya vendido o que la dirección esté mal escrita.</PageTitle>
        <Link to="/coches" className="btn-dark mt-10">Ver los coches disponibles</Link>
      </div>
    </>
  );
}
