import Button from "@/components/site/Button";
import PageTitle from "@/components/site/PageTitle";
import Seo from "@/components/Seo";

export default function NotFound() {
  return (
    <div className="page-top pb-[--air]">
      <Seo title="No encontrado · AutoHaus" description="Esta página no existe." />
      <PageTitle title="Esta plaza está vacía">Puede que el coche ya se haya vendido o que la dirección esté mal escrita.</PageTitle>
      <Button to="/coches" className="mt-12">Ver los coches disponibles</Button>
    </div>
  );
}
