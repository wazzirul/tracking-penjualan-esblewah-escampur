'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Header from './component/header';
import ProductCard from './component/ProductCard';
import OrderCard from './component/OrderCard';
import ScrollToTopButton from './component/ScrollToTopButton';
import ResetButton from './component/ResetButton';

import EsBlewah from '@/assets/es-blewah.jpg';
import EsCampur from '@/assets/es-campur.webp';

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

import {
  OrderItem,
  loadOrdersFromStorage,
  saveOrdersToStorage,
  formatCurrency,
  calculateTotalRevenue,
} from './hooks/useOrderManagement';

import { PRODUCT_PRICES, PRODUCT_COLORS, COLORS } from './lib/constants';

export default function Main() {
  const [isEditMode, setIsEditMode] = useState(false);
  const [nomor, setNomor] = useState<number | null>(null);
  const [esBlewah, setEsBlewah] = useState(0);
  const [esCampur, setEsCampur] = useState(0);
  const [catatan, setCatatan] = useState('');
  const [pesanError, setPesanError] = useState('');
  const [orderan, setOrderan] = useState<OrderItem[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  // Load orders from localStorage on mount
  useEffect(() => {
    setOrderan(loadOrdersFromStorage());
  }, []);

  // Save to localStorage whenever orders change
  useEffect(() => {
    if (orderan.length > 0 || localStorage.getItem('penjualan-es')) {
      saveOrdersToStorage(orderan);
    }
  }, [orderan]);

  const handleOrder = () => {
    if (esBlewah === 0 && esCampur === 0) {
      setPesanError('Jumlah es tidak boleh kosong');
      return;
    }
    const newOrder: OrderItem = {
      nomor: orderan.length + 1,
      esBlewah,
      esCampur,
      catatan,
      status: null,
      dateTime: new Date().toISOString(),
    };
    setOrderan([...orderan, newOrder]);
    resetForm();
  };

  const handleEditOrder = () => {
    if (esBlewah === 0 && esCampur === 0) {
      setPesanError('Jumlah es tidak boleh kosong');
      return;
    }
    setOrderan(orderan.map((order) =>
      order.nomor === nomor
        ? { ...order, esBlewah, esCampur, catatan }
        : order
    ));
    resetForm();
  };

  const handleDeleteOrder = (orderNomor: number) => {
    setOrderan(orderan.filter((order) => order.nomor !== orderNomor));
  };

  const handleCompleteOrder = (orderNomor: number) => {
    setOrderan(orderan.map((order) =>
      order.nomor === orderNomor
        ? { ...order, status: 'completed' as const }
        : order
    ));
  };

  const handleEditMode = (order: OrderItem) => {
    setNomor(order.nomor);
    setEsBlewah(order.esBlewah);
    setEsCampur(order.esCampur);
    setCatatan(order.catatan);
    setIsEditMode(true);
    document.getElementById('form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const resetForm = () => {
    setEsBlewah(0);
    setEsCampur(0);
    setCatatan('');
    setNomor(null);
    setIsEditMode(false);
    setPesanError('');
  };

  const handleResetOrderan = () => {
    localStorage.removeItem('penjualan-es');
    setOrderan([]);
  };

  const currentTotal = esBlewah * PRODUCT_PRICES.ES_BLEWAH + esCampur * PRODUCT_PRICES.ES_CAMPUR;

  // Filter orders based on selected filter
  const filteredOrders = orderan.filter((order) => {
    if (filter === 'all') return true;
    if (filter === 'pending') return order.status === null;
    if (filter === 'completed') return order.status === 'completed';
    return true;
  });

  // Count for filter badges
  const pendingCount = orderan.filter((o) => o.status === null).length;
  const completedCount = orderan.filter((o) => o.status === 'completed').length;

  return (
    <>
      <main className="flex min-h-screen w-full flex-col items-center px-4 sm:px-6 md:px-20 lg:px-40 py-8 sm:py-10 bg-gradient-to-br from-[#FFCDB2] via-[#FFE5D9] to-[#FFCDB2]">
        {/* Animated background blobs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#EB5A3C]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#EC7FA9]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* Header */}
        <Header />

        {/* Order Form Section */}
        <div
          id="form"
          className="relative flex flex-col items-stretch bg-white/70 backdrop-blur-md border-2 border-[#EB5A3C]/20 w-full max-w-2xl mt-8 sm:mt-10 rounded-3xl p-5 sm:p-6 gap-6 shadow-xl animate-fade-in"
        >
          {/* Edit Mode Badge */}
          {isEditMode && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#EB5A3C] to-[#EC7FA9] text-white px-4 py-1 rounded-full text-sm font-medium shadow-lg">
              ✏️ Mode Edit - Orderan #{nomor}
            </div>
          )}

          {/* Product Cards */}
          <div className="flex flex-col lg:flex-row gap-4">
            <ProductCard
              name="Es Blewah"
              price={PRODUCT_PRICES.ES_BLEWAH}
              quantity={esBlewah}
              image={EsBlewah}
              primaryColor={PRODUCT_COLORS.ES_BLEWAH.primary}
              secondaryColor={PRODUCT_COLORS.ES_BLEWAH.secondary}
              hoverColor={PRODUCT_COLORS.ES_BLEWAH.hover}
              onIncrease={() => setEsBlewah(esBlewah + 1)}
              onDecrease={() => esBlewah > 0 && setEsBlewah(esBlewah - 1)}
            />
            <ProductCard
              name="Es Campur"
              price={PRODUCT_PRICES.ES_CAMPUR}
              quantity={esCampur}
              image={EsCampur}
              primaryColor={PRODUCT_COLORS.ES_CAMPUR.primary}
              secondaryColor={PRODUCT_COLORS.ES_CAMPUR.secondary}
              hoverColor={PRODUCT_COLORS.ES_CAMPUR.hover}
              onIncrease={() => setEsCampur(esCampur + 1)}
              onDecrease={() => esCampur > 0 && setEsCampur(esCampur - 1)}
            />
          </div>

          {/* Notes Input */}
          <div className="flex flex-col gap-2">
            <label className="text-base font-medium text-[#EB5A3C]" htmlFor="catatan">
              📝 Catatan
            </label>
            <textarea
              name="catatan"
              id="catatan"
              onChange={(e) => setCatatan(e.target.value)}
              value={catatan}
              placeholder="Tambahkan catatan khusus..."
              className="w-full h-24 border-2 border-[#EB5A3C]/20 bg-white/50 rounded-xl p-4 text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-[#EB5A3C]/50 focus:bg-white transition-all duration-200 resize-none"
            />
          </div>

          {/* Error Message */}
          {pesanError && (
            <div className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-3 rounded-xl animate-shake">
              <span>⚠️</span>
              <p className="font-medium">{pesanError}</p>
            </div>
          )}

          {/* Total & Actions */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center bg-gradient-to-r from-[#EB5A3C]/5 to-[#EC7FA9]/5 px-4 py-3 rounded-xl">
              <span className="text-lg text-gray-600">Total Harga:</span>
              <span className="text-2xl font-bold text-[#EB5A3C]">
                {formatCurrency(currentTotal)}
              </span>
            </div>

            <button
              onClick={isEditMode ? handleEditOrder : handleOrder}
              className="w-full bg-gradient-to-r from-[#EB5A3C] to-[#DF9755] text-white py-3.5 rounded-xl font-semibold text-lg shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.02] active:scale-95"
            >
              {isEditMode ? '✓ Simpan Perubahan' : '+ Tambah Orderan'}
            </button>

            {isEditMode && (
              <button
                onClick={resetForm}
                className="w-full bg-gray-200 text-gray-700 py-3 rounded-xl font-medium transition-all duration-200 hover:bg-gray-300"
              >
                Batal
              </button>
            )}
          </div>
        </div>

        {/* Order List Section */}
        <div className="flex flex-col items-stretch bg-white/70 backdrop-blur-md border-2 border-[#EB5A3C]/20 w-full max-w-2xl mt-8 sm:mt-10 rounded-3xl p-5 sm:p-6 gap-6 shadow-xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {/* Header */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
              <div>
                <h2 className="text-2xl font-bold text-[#EB5A3C]">📋 List Orderan</h2>
                <p className="text-sm text-gray-500 mt-1">
                  {orderan.length} orderan tercatat
                </p>
              </div>
              <div className="bg-gradient-to-r from-[#EB5A3C] to-[#EC7FA9] text-white px-4 py-2 rounded-xl">
                <span className="text-sm">Total:</span>
                <span className="ml-2 font-bold">{formatCurrency(calculateTotalRevenue(orderan))}</span>
              </div>
            </div>

            {/* Filter Tabs */}
            {orderan.length > 0 && (
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    filter === 'all'
                      ? 'bg-[#EB5A3C] text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Semua ({orderan.length})
                </button>
                <button
                  onClick={() => setFilter('pending')}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    filter === 'pending'
                      ? 'bg-amber-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Belum ({pendingCount})
                </button>
                <button
                  onClick={() => setFilter('completed')}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                    filter === 'completed'
                      ? 'bg-green-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Selesai ({completedCount})
                </button>
              </div>
            )}
          </div>

          {/* Empty State */}
          {orderan.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <span className="text-5xl mb-4">🧊</span>
              <p className="text-lg font-medium">Belum ada orderan</p>
              <p className="text-sm">Tambahkan orderan pertama di atas!</p>
            </div>
          )}

          {/* Order List */}
          <div className="flex flex-col gap-4">
            {filteredOrders.length === 0 && orderan.length > 0 && (
              <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                <span className="text-4xl mb-3">
                  {filter === 'pending' ? '✅' : '⏳'}
                </span>
                <p className="text-base font-medium">
                  {filter === 'pending' 
                    ? 'Semua orderan sudah selesai!' 
                    : 'Belum ada orderan selesai'}
                </p>
              </div>
            )}
            {filteredOrders
              .slice()
              .reverse()
              .map((order) => (
                <OrderCard
                  key={order.nomor}
                  order={order}
                  onEdit={handleEditMode}
                  onDelete={handleDeleteOrder}
                  onComplete={handleCompleteOrder}
                />
              ))}
          </div>
        </div>

        {/* Reset Button - Fixed Bottom Left */}
        <ResetButton orderCount={orderan.length} onReset={handleResetOrderan} />

        {/* Scroll to Top Button */}
        <ScrollToTopButton targetId="form" inactivityTimeout={60000} />
      </main>
    </>
  );
}
