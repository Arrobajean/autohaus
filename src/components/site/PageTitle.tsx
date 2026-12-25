export default function PageTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <>
      <h1 className="max-w-4xl text-balance text-5xl font-medium leading-[1.02] tracking-[-0.04em] md:text-[5rem]">{title}</h1>
      {children && <p className="text-soft mt-6 max-w-2xl text-pretty text-lg leading-relaxed md:text-xl">{children}</p>}
    </>
  );
}
