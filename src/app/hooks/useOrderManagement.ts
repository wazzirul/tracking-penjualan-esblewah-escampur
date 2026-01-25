import { PRODUCT_PRICES, STORAGE_KEY } from '../lib/constants';

export type OrderStatus = 'completed' | null;

export interface OrderItem {
  nomor: number;
  esBlewah: number;
  esCampur: number;
  catatan: string;
  status: OrderStatus;
  dateTime: string;
}

export interface OrderFormState {
  nomor: number | null;
  esBlewah: number;
  esCampur: number;
  catatan: string;
  isEditMode: boolean;
  errorMessage: string;
}

export const initialFormState: OrderFormState = {
  nomor: null,
  esBlewah: 0,
  esCampur: 0,
  catatan: '',
  isEditMode: false,
  errorMessage: '',
};

export function loadOrdersFromStorage(): OrderItem[] {
  if (typeof window === 'undefined') return [];
  const savedData = localStorage.getItem(STORAGE_KEY);
  return savedData ? JSON.parse(savedData) : [];
}

export function saveOrdersToStorage(orders: OrderItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

export function calculateOrderTotal(order: OrderItem): number {
  return order.esBlewah * PRODUCT_PRICES.ES_BLEWAH + order.esCampur * PRODUCT_PRICES.ES_CAMPUR;
}

export function calculateTotalRevenue(orders: OrderItem[]): number {
  return orders.reduce((total, order) => total + calculateOrderTotal(order), 0);
}

export function formatCurrency(value: number): string {
  return value.toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
  });
}

export function formatDateTime(value: string): string {
  const date = new Date(value);
  
  const jam = date.getHours().toString().padStart(2, '0');
  const menit = date.getMinutes().toString().padStart(2, '0');
  const detik = date.getSeconds().toString().padStart(2, '0');
  const hari = date.getDate().toString().padStart(2, '0');
  
  const bulan = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ][date.getMonth()];
  
  const tahun = date.getFullYear();
  
  return `${jam}:${menit}:${detik}, ${hari} ${bulan} ${tahun}`;
}
