export function SessionList(){
    return (
        <div className="flex flex-col gap-3">
            <h2 className="text-base font-bold">Sesiones vigiladas</h2>
            <div>
                <label htmlFor="search" className="text-sm font-semibold">Buscar por ID</label>
                <input type="text" name="search" id="search" className="rounded-lg border border-slate-400 h-10 w-full px-3 text-sm" placeholder="Primeros caracteres del ID"/>
            </div>
                        
            <button className="flex flex-col border-2 border-line rounded-lg p-3 gap-2 text-left">
                <div className="flex flex-row items-center justify-between">
                    <div className="font-mono text-sm">34sdfsdf</div>
                    <div className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-900">En curso</div>
                </div>
                <div className="mt-1.5 text-sm text-muted">2 de 3 puntos - Hace 3 s</div>
            </button>
            
            <button className="flex flex-col border-2 border-blue-600 bg-blue-50 rounded-lg p-3 gap-2 text-left">
                <div className="flex flex-row items-center justify-between">
                    <div className="font-mono text-sm">34sdfsdf</div>
                    <div className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-900">En curso</div>
                </div>
                <div className="mt-1.5 text-sm text-muted">2 de 3 puntos - Hace 3 s</div>
            </button>
            
            <button className="min-h-11 border border-ink text-sm rounded-lg font-semibold">+ Vigilar sesión por ID</button>
        </div>
    )
}