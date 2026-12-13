export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="wrap pb-16 pt-40 md:pb-24 md:pt-52">
      <h1 className="heading text-display">{title}</h1>
      <span className="mt-8 block h-px w-24 bg-violet" aria-hidden />
      {children && <p className="mt-8 max-w-xl text-lg text-mute">{children}</p>}
    </header>
  );
}
