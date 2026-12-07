"use client";

import { useEffect, useRef, useState } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};

const CLOSE_DURATION_MS = 180;

export default function Modal({ open, onClose, title, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [rendered, setRendered] = useState(open);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open) {
      setRendered(true);
      const frame = requestAnimationFrame(() => {
        if (ref.current && !ref.current.open) {
          ref.current.showModal();
        }
      });
      return () => cancelAnimationFrame(frame);
    }

    if (dialog.open) {
      dialog.close();
    }

    const timer = window.setTimeout(() => {
      setRendered(false);
    }, CLOSE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-soft-mint/50 bg-warm-ivory p-0 text-charcoal shadow-xl backdrop:bg-charcoal/50 backdrop:backdrop-blur-[2px] scrollbar-none [&::-webkit-scrollbar]:hidden opacity-0 scale-95 translate-y-2 transition-[opacity,transform,display,overlay] transition-discrete duration-200 ease-out open:opacity-100 open:scale-100 open:translate-y-0 backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-200 open:backdrop:opacity-100 starting:open:opacity-0 starting:open:scale-95 starting:open:translate-y-2 starting:open:backdrop:opacity-0 motion-reduce:transition-none motion-reduce:backdrop:transition-none"
    >
      <div className="max-h-[90vh] overflow-y-auto p-6 scrollbar-none [&::-webkit-scrollbar]:hidden">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id="modal-title" className="font-heading text-xl font-bold">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md px-2 text-lg leading-none text-charcoal/70 transition-colors hover:text-charcoal"
          >
            ×
          </button>
        </div>
        {open || rendered ? children : null}
      </div>
    </dialog>
  );
}
