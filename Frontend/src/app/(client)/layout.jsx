'use client';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import React, { useEffect, useState } from 'react';
import '@/styles/globals.css';
import { useDispatch } from 'react-redux';
import { getProduct } from '@/lib/api/apiProduct';
import { setProduct } from '@/redux/store/slices/productSlice';
import { getCategory } from '@/lib/api/apiCategory';
import { setCategory } from '@/redux/store/slices/categorySlice';
import { getVoucher } from '@/lib/api/apiVoucher';
import { setVouchers } from '@/redux/store/slices/voucherSlice';
import { toast } from 'react-toastify';
import { Loader } from 'lucide-react';

export default function BaseLayout({ children }) {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [products, categories, vouchers] = await Promise.all([
          getProduct(),
          getCategory(),
          getVoucher(),
        ]);
        // Phía khách chỉ hiển thị sản phẩm đang bật (admin tự lấy danh sách riêng)
        if (products) dispatch(setProduct(products.filter((p) => p.active)));
        if (categories) dispatch(setCategory(categories));
        if (vouchers) dispatch(setVouchers(vouchers));
      } catch (error) {
        toast.error(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [dispatch]);
  if (loading) {
    return (
      <div className="flex justify-center items-center gap-2 w-screen h-screen">
        <Loader className="w-6 h-6 animate-spin text-main" />
      </div>
    );
  }
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-[4.125rem] mdc:pt-[7.375rem] ">{children}</main>
      <Footer />
    </div>
  );
}
