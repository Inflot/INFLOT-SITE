'use client';

import type { ButtonHTMLAttributes } from 'react';

type ScrollToSectionProps = Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'type'
> & {
    targetId: string;
};

export default function ScrollToSection({
    targetId,
    className = '',
    onClick,
    ...props
}: ScrollToSectionProps) {
    return (
        <button
            {...props}
            type='button'
            className={`appearance-none border-0 bg-transparent p-0 font-[inherit] cursor-pointer outline-none focus:outline-none focus-visible:underline ${className}`}
            onClick={(event) => {
                onClick?.(event);

                if (event.defaultPrevented) return;

                document
                    .getElementById(targetId)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
        />
    );
}
