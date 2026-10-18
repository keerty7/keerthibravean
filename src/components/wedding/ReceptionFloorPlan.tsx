import { RECEPTION_TABLES } from '@/lib/reception-seating';

const ReceptionFloorPlan = ({ selectedTables = [] }: { selectedTables?: number[] }) => (
  <section aria-label="Reception floor plan" className="mt-12">
    <h2 className="font-display text-2xl text-center mb-6">The Reception</h2>
    <div className="overflow-x-auto pb-3">
      <div className="min-w-[680px] aspect-[1.8] border border-gold-light bg-card p-5 grid grid-cols-[1fr_150px_1fr] grid-rows-[48px_1fr_48px] gap-4">
        <div className="col-start-2 border border-gold bg-champagne text-center flex flex-col justify-center text-xs">
          <span className="font-display text-lg">Head table</span><span>Bride, groom & parents</span>
        </div>
        {(['left', 'right'] as const).map(side => (
          <div key={side} className={`row-start-2 grid grid-cols-2 grid-rows-5 gap-2 ${side === 'left' ? 'col-start-1' : 'col-start-3'}`}>
            {RECEPTION_TABLES.filter(t => t.side === side).map(t => (
              <div key={t.number} aria-label={`Table ${t.number}, ${t.name}`} className={`rounded-full border flex items-center justify-center gap-2 px-2 text-xs ${selectedTables.includes(t.number) ? 'bg-accent text-accent-foreground border-accent ring-2 ring-gold' : 'bg-background border-gold-light text-foreground'}`}>
                <span className="font-sans font-semibold">{t.number}</span><span className="font-display text-sm">{t.name}</span>
              </div>
            ))}
          </div>
        ))}
        <div className="col-start-2 row-start-2 border border-gold-light bg-muted/60 flex items-center justify-center text-center font-display text-2xl">Dance<br />floor</div>
        <div className="col-start-1 row-start-3 border border-border text-center flex items-center justify-center font-display text-lg">Bar</div>
        <div className="col-start-2 row-start-3 border border-border text-center flex items-center justify-center font-display text-lg">Screen</div>
        <p className="col-start-3 row-start-3 text-xs text-muted-foreground self-center text-center">10–12 guests per table</p>
      </div>
    </div>
  </section>
);

export default ReceptionFloorPlan;