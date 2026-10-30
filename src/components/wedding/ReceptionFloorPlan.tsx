import { RECEPTION_TABLE_COLUMNS } from '@/lib/reception-seating';

const ReceptionFloorPlan = ({ selectedTables = [] }: { selectedTables?: number[] }) => (
  <section aria-label="Reception floor plan" className="mt-12">
    <h2 className="font-display text-2xl text-center mb-6">The Reception</h2>
    <div className="overflow-x-auto pb-3">
      <div className="min-w-[640px] sm:min-w-[980px] aspect-[1.45] sm:aspect-[1.7] border border-gold-light bg-card p-3 sm:p-5 grid gap-2 sm:gap-3 grid-cols-[repeat(3,minmax(0,1fr))_60px_repeat(3,minmax(0,1fr))] sm:grid-cols-[repeat(3,minmax(0,1fr))_130px_repeat(3,minmax(0,1fr))] grid-rows-[72px_1fr_40px] sm:grid-rows-[64px_1fr_48px]">
        <div className={`col-start-4 row-start-1 border border-gold text-center flex flex-col items-center justify-center text-xs px-1 overflow-hidden ${selectedTables.includes(0) ? 'bg-accent text-accent-foreground ring-2 ring-gold' : 'bg-champagne'}`}>
          <span className="font-display text-xs sm:text-base leading-tight">Head table</span><span className="leading-tight text-[9px] sm:text-xs">Bride, groom & parents</span>
        </div>
        {RECEPTION_TABLE_COLUMNS.map((column, index) => (
          <div key={column[0]?.number} className={`row-start-2 flex flex-col justify-evenly gap-2 ${['col-start-1', 'col-start-2', 'col-start-3', 'col-start-5', 'col-start-6', 'col-start-7'][index]}`}>
            {column.map(t => (
              <div key={t.number} aria-label={`Table ${t.number}, ${t.name}, ${t.tamil}, ${t.meaning}`} className={`h-[72px] sm:h-20 shrink-0 rounded-full border flex flex-col items-center justify-center px-1 text-xs ${selectedTables.includes(t.number) ? 'bg-accent text-accent-foreground border-accent ring-2 ring-gold' : 'bg-background border-gold-light text-foreground'}`}>
                <span className="font-sans font-semibold text-[11px] leading-none">{t.number}</span>
                <span className="font-tamil text-[10px] sm:text-sm leading-tight whitespace-nowrap text-center">{t.tamil}</span>
                <span className="font-display text-xs sm:text-sm leading-tight break-words max-w-full text-center">{t.name}</span>
                <span className="text-[9px] sm:text-[10px] leading-tight text-muted-foreground break-words max-w-full text-center">({t.meaning})</span>
              </div>
            ))}
          </div>
        ))}
        <div className="col-start-4 row-start-2 border border-gold-light bg-muted/60 flex items-center justify-center text-center font-display text-lg sm:text-2xl">Dance<br />floor</div>
        <div className="col-start-1 col-span-3 row-start-3 border border-border text-center flex items-center justify-center font-display text-lg">Bar</div>
        <div className="col-start-4 row-start-3 border border-border text-center flex items-center justify-center font-display text-lg">Screen</div>
        <p className="col-start-5 col-span-3 row-start-3 text-xs text-muted-foreground self-center text-center">10–12 guests per table</p>
      </div>
    </div>
  </section>
);

export default ReceptionFloorPlan;
