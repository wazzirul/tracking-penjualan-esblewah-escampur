'use client';
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogFooter,
} from '@/components/ui/dialog';
import { COLORS } from '../lib/constants';

interface ResetButtonProps {
  orderCount: number;
  onReset: () => void;
}

export default function ResetButton({ orderCount, onReset }: ResetButtonProps) {
  const [showSecondConfirm, setShowSecondConfirm] = useState(false);

  if (orderCount === 0) return null;

  const handleFirstConfirm = () => {
    setShowSecondConfirm(true);
  };

  const handleFinalReset = () => {
    onReset();
    setShowSecondConfirm(false);
  };

  const handleCancel = () => {
    setShowSecondConfirm(false);
  };

  return (
    <>
      {/* Fixed Trash Button - Bottom Left */}
      <Dialog>
        <DialogTrigger asChild>
          <button
            className="fixed bottom-6 left-6 z-50 w-12 h-12 rounded-full bg-red-500 text-white shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-red-600 hover:shadow-xl hover:scale-110 active:scale-95"
            aria-label="Reset semua orderan"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </DialogTrigger>
        
        {/* First Confirmation Dialog */}
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-[#EB5A3C]">🗑️ Mulai Hari Baru?</DialogTitle>
            <DialogDescription className="text-base">
              Anda akan menghapus <strong>{orderCount} orderan</strong> dari hari kemarin.
              <br /><br />
              Apakah Anda yakin ingin memulai pencatatan baru?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <DialogClose asChild>
              <button className="flex-1 sm:flex-none bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors">
                Batal
              </button>
            </DialogClose>
            <DialogClose asChild>
              <button
                onClick={handleFirstConfirm}
                className="flex-1 sm:flex-none bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition-colors"
              >
                Ya, Lanjutkan
              </button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Second Confirmation Dialog */}
      <Dialog open={showSecondConfirm} onOpenChange={setShowSecondConfirm}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-red-600">⚠️ Konfirmasi Terakhir</DialogTitle>
            <DialogDescription className="text-base">
              <strong>PERINGATAN:</strong> Semua {orderCount} orderan akan dihapus permanen!
              <br /><br />
              Tindakan ini <strong>TIDAK DAPAT DIBATALKAN</strong>.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <button 
              onClick={handleCancel}
              className="flex-1 sm:flex-none bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Batal
            </button>
            <button
              onClick={handleFinalReset}
              className="flex-1 sm:flex-none bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              ✓ Ya, Hapus Semua
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
