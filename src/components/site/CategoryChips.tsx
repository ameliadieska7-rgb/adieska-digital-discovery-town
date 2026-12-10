type Props = { names: string[]; active: string | undefined; onPick: (name: string | undefined) => void };
const chip = (on: boolean) => `rounded-full px-4 py-2 text-sm font-bold transition-colors ${on ? "bg-primary text-primary-foreground" : "bg-card border border-border hover:bg-accent"}`;

export function CategoryChips({ names, active, onPick }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      <button className={chip(!active)} onClick={() => onPick(undefined)}>Semua</button>
      {names.map((n) => <button key={n} className={chip(active === n)} onClick={() => onPick(n)}>{n}</button>)}
    </div>
  );
}
