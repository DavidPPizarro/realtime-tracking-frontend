import Image from 'next/image'

export default function Loading() {
    return (
        <div role="status" className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
            <Image
                loading="eager"
                src="/illustrations/route-loading.svg"
                alt=""
                width={160}
                height={96}
            />
            <p className="text-sm font-medium text-slate-600">En camino…</p>
        </div>
    )
}
