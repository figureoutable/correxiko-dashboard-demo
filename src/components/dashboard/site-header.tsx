export function SiteHeader() {
  return (
    <header className="flex items-center gap-3.5">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-lg font-semibold text-primary-foreground">
        C
      </div>
      <div>
        <h1 className="text-lg font-semibold leading-tight text-foreground sm:text-xl">Correxiko</h1>
        <p className="text-sm text-muted-foreground">Financial reporting · demo data</p>
      </div>
    </header>
  );
}
