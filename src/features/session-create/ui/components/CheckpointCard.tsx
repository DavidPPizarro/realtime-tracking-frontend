import { Trash2 } from "lucide-react";
import { CheckpointField } from "../checkpoint-draft.types";

type CheckpointCardProps = {
    number: number;
    latitude: string;
    longitude: string;
    radius: string;
    onChange: (field: CheckpointField, value: string) => void;
    onRemove: () => void
}


export function CheckpointCard({ number, latitude, longitude, radius, onChange, onRemove }: CheckpointCardProps) {
    return (
        <article className="rounded-2xl border border-line bg-slate-50 px-4 pt-3.5 pb-4">
            <div className="flex items-center justify-between gap-2.5">
                <div className="flex gap-2 items-center">
                    <div className="flex size-7 items-center justify-center rounded-full bg-ink text-[13px] font-bold text-white">{number}</div>
                    <div className="flex-1 text-[15px] font-semibold">Punto {number}</div>
                </div>
                <button 
                    type="button" 
                    className="flex size-11 items-center justify-center rounded-[10px] text-muted hover:bg-slate-200" 
                    aria-label={`Quitar punto ${number}`}
                    onClick={onRemove}
                >
                    <Trash2 className="size-4.5" />
                </button>
            </div>
            <div className="mt-1.5 grid grid-cols-3 gap-2.5">
                <div className="min-w-0">
                    <label className="mb-1 block text-xs font-semibold text-muted" htmlFor={`lat-${number}`}>Latitud</label>
                    <input     
                        className="h-11 w-full rounded-[10px] border border-slate-400 bg-surface px-2.5 font-mono text-sm" 
                        type="number" 
                        name={`lat-${number}`} 
                        id={`lat-${number}`} 
                        value={latitude} 
                        onChange={(event) => onChange('latitude', event.target.value)} 
                    />
                </div>
                <div className="min-w-0">
                    <label className="mb-1 block text-xs font-semibold text-muted" htmlFor={`lon-${number}`}>Longitud</label>
                    <input     
                        className="h-11 w-full rounded-[10px] border border-slate-400 bg-surface px-2.5 font-mono text-sm" 
                        type="number" 
                        name={`lon-${number}`} 
                        id={`lon-${number}`} 
                        value={longitude} 
                        onChange={(event) => onChange('longitude', event.target.value)} 
                    />
                </div>
                <div className="min-w-0">
                    <label className="mb-1 block text-xs font-semibold text-muted" htmlFor={`rad-${number}`}>Radio (m)</label>
                    <input     
                        className="h-11 w-full rounded-[10px] border border-slate-400 bg-surface px-2.5 font-mono text-sm" 
                        type="number" 
                        name={`rad-${number}`} 
                        id={`rad-${number}`} 
                        value={radius} 
                        onChange={(event) => onChange('radius', event.target.value)} 
                    />
                </div>
            </div>
        </article>
    )
}