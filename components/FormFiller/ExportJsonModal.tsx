"use client";

import { Fragment, useEffect, useRef, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Check, Code, Copy, Download, X } from 'lucide-react';

interface ExportJsonModalProps {
  isOpen: boolean;
  onClose: () => void;
  jsonContent: string;
  fileName: string;
  questionCount: number;
  onDownload: () => void;
  onCopy: () => Promise<boolean>;
}

/**
 * Modal displaying formatted extracted Google Form JSON with copy and download actions.
 */
export default function ExportJsonModal({
  isOpen,
  onClose,
  jsonContent,
  fileName,
  questionCount,
  onDownload,
  onCopy,
}: ExportJsonModalProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    }
  }, [isOpen]);

  const handleCopyClick = async () => {
    const ok = await onCopy();
    if (!ok) return;

    setCopied(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2000);
  };

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-150" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-10 overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <Dialog.Panel
                className="relative w-full transform overflow-hidden rounded-2xl p-5 text-left shadow-2xl transition-all sm:my-8 sm:max-w-3xl card-glass"
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                <div className="flex items-start justify-between gap-3 border-b pb-3" style={{ borderColor: 'var(--border)' }}>
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ background: 'var(--accent-dim)' }}
                    >
                      <Code className="h-5 w-5 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <Dialog.Title as="h3" className="text-base font-bold text-text-primary truncate">
                        Dữ liệu JSON đã trích xuất
                      </Dialog.Title>
                      <p className="text-xs text-text-muted font-mono truncate">
                        {fileName} • {questionCount} câu hỏi
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Đóng"
                    className="rounded-lg p-1.5 text-text-muted hover:bg-subtle hover:text-text-primary transition-all duration-200 active:scale-95"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4">
                  <pre
                    className="rounded-xl p-4 font-mono text-xs leading-relaxed overflow-auto max-h-[55vh] custom-scrollbar whitespace-pre-wrap break-words text-text-primary"
                    style={{
                      background: 'var(--bg-base)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {jsonContent}
                  </pre>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl bg-subtle px-4 py-2 text-xs font-bold text-text-primary hover:bg-ui-border-strong transition-all duration-200 active:scale-95"
                  >
                    Đóng
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyClick}
                    className="rounded-xl px-4 py-2 text-xs font-bold text-text-primary bg-subtle hover:bg-ui-border-strong transition-all duration-200 active:scale-95 flex items-center gap-1.5"
                    style={{ border: '1px solid var(--border-strong)' }}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent" />
                        <span className="text-accent">Đã sao chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-accent" />
                        <span>Sao chép JSON</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onDownload}
                    className="btn-primary rounded-xl px-4 py-2 text-xs font-black transition-all duration-200 active:scale-95 flex items-center gap-1.5 shadow-md"
                  >
                    <Download className="h-3.5 w-3.5 text-on-accent" />
                    <span>Tải file .json</span>
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
