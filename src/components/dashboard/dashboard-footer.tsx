export function DashboardFooter({ note }: { note: string }) {
  return (
    <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 pb-2 text-xs text-muted-foreground">
      <span>© 2026 Kementerian Kerja Raya Malaysia. All rights reserved.</span>
      <span>{note}</span>
    </footer>
  );
}
