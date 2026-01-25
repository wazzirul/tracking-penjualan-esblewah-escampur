'use client';
import React from 'react';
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
import { OrderItem, formatCurrency, formatDateTime, calculateOrderTotal } from '../hooks/useOrderManagement';
import { PRODUCT_COLORS, COLORS } from '../lib/constants';

interface OrderCardProps {
  order: OrderItem;
  onEdit: (order: OrderItem) => void;
  onDelete: (nomor: number) => void;
  onComplete: (nomor: number) => void;
}

export default function OrderCard({ order, onEdit, onDelete, onComplete }: OrderCardProps) {
  const total = calculateOrderTotal(order);
  const isCompleted = order.status === 'completed';

  return (
    <div className={`flex flex-col items-stretch border-2 min-w-full rounded-2xl p-5 gap-4 backdrop-blur-sm shadow-lg transition-all duration-300 hover:shadow-xl animate-fade-in ${
      isCompleted 
        ? 'border-green-500/30 bg-gradient-to-br from-green-50/80 to-emerald-50/80' 
        : 'border-[#EB5A3C]/30 bg-gradient-to-br from-white/80 to-[#FFEDFA]/80'
    }`}>
      {/* Header */}
      <div className="flex flex-row justify-between items-start gap-2 flex-wrap">
        <div className="flex flex-col w-full gap-1">
          <div className="flex items-center w-full justify-between gap-2">
            <p className={`text-xl font-bold ${isCompleted ? 'text-green-600' : 'text-[#EB5A3C]'}`}>
              Orderan #{order.nomor}
            </p>
            {isCompleted && (
              <span className="bg-green-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                ✓ Selesai
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500">
            {formatDateTime(order.dateTime)}
          </p>
        </div>
        <span className={`text-lg font-bold px-3 py-1 rounded-full ${
          isCompleted 
            ? 'text-green-600 bg-green-500/10' 
            : 'text-[#EB5A3C] bg-[#EB5A3C]/10'
        }`}>
          {formatCurrency(total)}
        </span>
      </div>

      {/* Order Items */}
      <div className={`flex flex-col gap-2 py-2 border-y ${isCompleted ? 'border-green-500/10' : 'border-[#EB5A3C]/10'}`}>
        {order.esBlewah > 0 && (
          <div className="flex flex-row justify-between items-center">
            <div className="flex items-center gap-2">
              <span 
                className="size-3 rounded-full"
                style={{ backgroundColor: PRODUCT_COLORS.ES_BLEWAH.primary }}
              />
              <span className="text-gray-700">Es Blewah</span>
            </div>
            <span className="font-semibold text-gray-800">×{order.esBlewah}</span>
          </div>
        )}
        {order.esCampur > 0 && (
          <div className="flex flex-row justify-between items-center">
            <div className="flex items-center gap-2">
              <span 
                className="size-3 rounded-full"
                style={{ backgroundColor: PRODUCT_COLORS.ES_CAMPUR.primary }}
              />
              <span className="text-gray-700">Es Campur</span>
            </div>
            <span className="font-semibold text-gray-800">×{order.esCampur}</span>
          </div>
        )}
      </div>

      {/* Notes */}
      {order.catatan && (
        <div className="flex flex-col gap-1 bg-amber-50/50 rounded-lg p-3">
          <p className="text-xs font-medium text-amber-700 uppercase tracking-wide">Catatan</p>
          <p className="text-sm text-gray-700">{order.catatan}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col gap-3 pt-2">
        {/* Complete Button - Full Width */}
        {!isCompleted ? (
          <button
            onClick={() => onComplete(order.nomor)}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-95"
          >
            ✓ Selesaikan Pesanan
          </button>
        ) : (
          <div className="w-full bg-green-100 text-green-700 px-4 py-2.5 rounded-xl font-medium text-center">
            ✓ Pesanan Selesai
          </div>
        )}
        
        {/* Edit & Delete Buttons */}
        <div className="flex flex-row gap-3">
          <button
            onClick={() => onEdit(order)}
            className="flex-1 bg-gradient-to-r from-[#EB5A3C] to-[#DF9755] text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-95"
          >
            Edit
          </button>
          <Dialog>
            <DialogTrigger asChild>
              <button 
                className="flex-1 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-200 hover:shadow-lg hover:scale-[1.02] active:scale-95"
                style={{ backgroundColor: COLORS.danger }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = COLORS.dangerHover}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = COLORS.danger}
              >
                Hapus
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-[#EB5A3C]">Hapus Orderan #{order.nomor}</DialogTitle>
                <DialogDescription>
                  Apakah anda yakin ingin menghapus orderan ini? Tindakan ini tidak dapat dibatalkan.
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
                    onClick={() => onDelete(order.nomor)}
                    className="flex-1 sm:flex-none text-white px-4 py-2 rounded-lg font-medium transition-colors"
                    style={{ backgroundColor: COLORS.danger }}
                  >
                    Ya, Hapus
                  </button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
