import type { Ref } from "react";

export function WatchSessionDialog({ ref }: { ref: Ref<HTMLDialogElement> }){
    return(
        <dialog ref={ref} className="m-auto w-full max-w-md rounded-2xl p-6 backdrop:bg-ink/50">
            <h2 className="text-lg font-bold">Vigilar sesión</h2>
            <p className="mt-1.5 text-sm text-muted">Pega el ID que devolvió la API al crear sesión. Se guardará en este navegador.</p>
            <label htmlFor="sid" className="mt-4 block text-sm font-semibold">ID de la sesión</label>
            <input type="text" name="sid" id="sid"  className="mt-1.5 h-11 w-full rounded-lg border-2 border-red-700 px-3 font-mono text-sm"/>
            <span className="mt-2 block text-sm font-medium text-red-800">El ID debe ser un UUID completo, por ejemplo 435344554353453543.</span>
            <form method="dialog" className="flex items-center justify-end gap-3">
                <button className="min-h-11 rounded-lg border border-slate-400 px-4 text-sm font-semibold">Cancelar</button>
                <button className="min-h-11 rounded-lg bg-ink px-5 text-sm font-semibold text-white">Vigilar</button>
            </form>
        </dialog>
    )
}