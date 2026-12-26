export default function PageTitle({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-16">
      <h1 className="text-balance font-display text-[clamp(4rem,13vw,13rem)] leading-[0.82] tracking-[-0.015em]">{title}</h1>
      {children && <p className="max-w-[40ch] text-pretty text-xl leading-snug lg:pb-3">{children}</p>}
    </div>
  );
}
