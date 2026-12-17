'use client';

import { useState, useEffect } from 'react';
import { X, AlertTriangle, ExternalLink, Link2 } from 'lucide-react';

const STORAGE_KEY_HIDE_TODAY = 'tomeet_welcome_popup_hide_date';
const SESSION_KEY_SHOWN = 'tomeet_welcome_popup_shown_session';

function getTodayDateString(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export default function WelcomePopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [dontShowToday, setDontShowToday] = useState(false);

    useEffect(() => {
        const today = getTodayDateString();
        const hiddenDate = localStorage.getItem(STORAGE_KEY_HIDE_TODAY);
        const alreadyShownInSession = sessionStorage.getItem(SESSION_KEY_SHOWN);

        if (hiddenDate === today || alreadyShownInSession === 'true') {
            return;
        }

        const timer = setTimeout(() => {
            setIsOpen(true);
            sessionStorage.setItem(SESSION_KEY_SHOWN, 'true');
        }, 400);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = originalOverflow;
        };
    }, [isOpen]);

    const handleClose = () => {
        if (dontShowToday) {
            localStorage.setItem(STORAGE_KEY_HIDE_TODAY, getTodayDateString());
        }
        setIsOpen(false);
    };

    if (!isOpen) return null;

    return (
        <div
            onClick={handleClose}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 sm:p-6 animate-in fade-in duration-300"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-[440px] bg-white rounded-3xl border border-[#e6ccb2] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
            >
                {/* Header: Ikon, Badge & Tombol Tutup Sejajar */}
                <div className="px-5 sm:px-6 pt-5 sm:pt-6 pb-4 flex items-center justify-between gap-3 border-b border-[#e6ccb2]/50 bg-[#FAF0E6]/35">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-600 flex items-center justify-center shrink-0">
                            <AlertTriangle className="w-5 h-5" />
                        </div>
                        <div className="text-left min-w-0">
                            <span className="inline-block text-[10px] font-black text-[#8c5a3c] uppercase tracking-wider leading-none">
                                Pemberitahuan Layanan
                            </span>
                            <h3 className="text-sm sm:text-base font-black text-[#3d2314] leading-snug mt-0.5">
                                Gangguan Server Sementara
                            </h3>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Tutup Pemberitahuan"
                        className="w-8 h-8 rounded-full bg-white hover:bg-[#8c5a3c] text-[#8c5a3c] hover:text-white border border-[#e6ccb2]/80 flex items-center justify-center shrink-0 transition active:scale-95 cursor-pointer"
                    >
                        <X className="w-4 h-4 stroke-[2.5]" />
                    </button>
                </div>

                {/* Body: Rata Kiri agar Rapi & Nyaman Dibaca */}
                <div className="p-5 sm:p-6 space-y-4">
                    <div className="text-left space-y-2.5 text-xs sm:text-[13px] text-[#5a4232] font-medium leading-relaxed">
                        <p>
                            Mohon maaf atas ketidaknyamanannya. Sejak{' '}
                            <span className="font-bold text-[#3d2314]">14 Desember 2026</span>, server
                            kami sedang mengalami kendala teknis sehingga seluruh data di website To Meet
                            Cafe untuk sementara belum dapat diakses.
                        </p>
                        <p>
                            Selama proses pemulihan berlangsung, informasi layanan dan tautan penting kami
                            dialihkan sementara melalui halaman resmi berikut:
                        </p>
                    </div>

                    {/* Kartu Tautan Alternatif */}
                    <a
                        href="https://desty.page/tomeet.cafe"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#FAF0E6]/60 hover:bg-[#FAF0E6] border border-[#e6ccb2] transition group"
                    >
                        <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-white border border-[#e6ccb2]/70 text-[#8c5a3c] flex items-center justify-center shrink-0">
                                <Link2 className="w-4 h-4" />
                            </div>
                            <div className="text-left min-w-0">
                                <span className="block text-[10px] font-bold text-[#8c5a3c] uppercase tracking-wider leading-none">
                                    Halaman Alternatif
                                </span>
                                <span className="block text-xs sm:text-[13px] font-black text-[#3d2314] truncate mt-0.5">
                                    desty.page/tomeet.cafe
                                </span>
                            </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-[#8c5a3c] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition shrink-0" />
                    </a>

                    {/* Tombol Aksi Simetris */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        <a
                            href="https://desty.page/tomeet.cafe"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={handleClose}
                            className="w-full py-2.5 px-4 bg-[#8c5a3c] hover:bg-[#73482f] active:scale-[0.98] text-white font-black text-xs rounded-xl shadow-xs transition inline-flex items-center justify-center gap-1.5 uppercase tracking-wider cursor-pointer"
                        >
                            <span>Buka Desty Page</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        </a>
                        <button
                            type="button"
                            onClick={handleClose}
                            className="w-full py-2.5 px-4 bg-[#FAF0E6] hover:bg-[#e6ccb2]/70 active:scale-[0.98] text-[#3d2314] font-black text-xs rounded-xl border border-[#e6ccb2] transition uppercase tracking-wider cursor-pointer"
                        >
                            Mengerti
                        </button>
                    </div>
                </div>

                {/* Footer: Checklist "Jangan lihatkan lagi hari ini" */}
                <div className="px-5 sm:px-6 py-3.5 border-t border-[#e6ccb2]/50 bg-[#FAF0E6]/25 flex items-center justify-center">
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none group">
                        <input
                            type="checkbox"
                            checked={dontShowToday}
                            onChange={(e) => setDontShowToday(e.target.checked)}
                            className="w-4 h-4 rounded border-[#e6ccb2] text-[#8c5a3c] focus:ring-[#8c5a3c] cursor-pointer accent-[#8c5a3c]"
                        />
                        <span className="text-xs font-bold text-[#6c584c] group-hover:text-[#3d2314] transition">
                            Jangan lihatkan lagi hari ini
                        </span>
                    </label>
                </div>
            </div>
        </div>
    );
}