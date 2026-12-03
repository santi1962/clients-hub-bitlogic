export function CreditoCgs({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://cgsolutionsdev.com"
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 text-xs text-muted-foreground opacity-80 transition-opacity hover:opacity-100 ${className}`}
    >
      Sitio desarrollado por
      <img src="/assets/brand/cgs-logo.png" alt="CGSolutions" width={994} height={321} loading="lazy" className="h-4 w-auto" />
    </a>
  );
}
