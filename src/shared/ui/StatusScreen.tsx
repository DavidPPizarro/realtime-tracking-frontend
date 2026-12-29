import Image from 'next/image';
import type { ReactNode } from 'react';

type StatusScreenProps = {
    image: string;
    imageAlt: string;
    title: string;
    description?: string;
    children?: ReactNode;
    footnote?: string;
};

export function StatusScreen({ image, imageAlt, title, description, children, footnote }: StatusScreenProps) {
    return (
        <div className='flex justify-center py-8 md:py-16'>
            <section className='w-full max-w-140 rounded-[20px] border border-slate-200 bg-white px-7 pt-8 pb-10 text-center shadow-[0_8px_24px_rgba(15,23,42,0.06)]'>
                <Image loading="eager" className='mx-auto h-auto w-full max-w-105' src={image} alt={imageAlt} width={420} height={259} />
                <h1 className='mt-6 text-[28px] leading-tight font-bold tracking-tight text-balance text-slate-900'>{title}</h1>
                <p className='mx-auto mt-2.5 max-w-100 text-[15px] leading-6 text-slate-600'>{description}</p>
                <div className='mt-7 flex flex-wrap justify-center gap-3'>{children}</div>
                {footnote && <p className="mt-6 text-xs text-slate-600">{footnote}</p>}
            </section>
        </div>
    )
}