// Tipos mínimos do script do GoatCounter (index.html)
interface Window {
  goatcounter?: { count?: (opts: { path: string; title?: string; event?: boolean }) => void }
}
