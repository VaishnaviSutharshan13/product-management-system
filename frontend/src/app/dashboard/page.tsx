'use client';

import { ProductForm } from '@/components/ProductForm';
import { ProductTable } from '@/components/ProductTable';
import { clearAuth, getUser, isAuthenticated } from '@/lib/auth';
import { apiRequest } from '@/lib/api';
import { Product, User } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace('/login');
      return;
    }

    setCurrentUser(getUser<User>());
    fetchProducts();
  }, [router]);

  async function fetchProducts() {
    setLoadingProducts(true);
    setError('');

    try {
      const data = await apiRequest<Product[]>('/products', {
        method: 'GET',
        requiresAuth: true,
      });
      setProducts(data);
    } catch (requestError) {
      if (
        requestError instanceof Error &&
        requestError.message.toLowerCase().includes('unauthorized')
      ) {
        clearAuth();
        router.replace('/login');
        return;
      }

      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Failed to fetch products',
      );
    } finally {
      setLoadingProducts(false);
    }
  }

  async function handleCreateOrUpdate(values: {
    name: string;
    description: string;
    price: number;
  }) {
    setSaving(true);
    setError('');

    try {
      if (editingProduct) {
        await apiRequest<Product>(`/products/${editingProduct.id}`, {
          method: 'PATCH',
          body: values,
          requiresAuth: true,
        });
        setEditingProduct(null);
      } else {
        await apiRequest<Product>('/products', {
          method: 'POST',
          body: values,
          requiresAuth: true,
        });
      }

      await fetchProducts();
    } catch (requestError) {
      const message =
        requestError instanceof Error
          ? requestError.message
          : 'Failed to save product';
      setError(message);
      throw new Error(message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?',
    );
    if (!confirmed) return;

    setDeletingId(id);
    setError('');

    try {
      await apiRequest<{ message: string }>(`/products/${id}`, {
        method: 'DELETE',
        requiresAuth: true,
      });

      setProducts((prev) => prev.filter((product) => product.id !== id));

      if (editingProduct?.id === id) {
        setEditingProduct(null);
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Failed to delete product',
      );
    } finally {
      setDeletingId(null);
    }
  }

  function handleLogout() {
    clearAuth();
    router.replace('/login');
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl p-4 md:p-8">
      <header className="mb-6 flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Product Dashboard</h1>
          <p className="text-sm text-slate-600">
            Welcome{currentUser?.name ? `, ${currentUser.name}` : ''}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="border border-slate-300 text-slate-700 hover:bg-slate-100"
        >
          Logout
        </button>
      </header>

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section className="grid gap-4 lg:grid-cols-[360px_1fr]">
        <ProductForm
          initialProduct={editingProduct}
          onSubmit={handleCreateOrUpdate}
          onCancelEdit={() => setEditingProduct(null)}
          loading={saving}
        />

        <div>
          {loadingProducts ? (
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              Loading products...
            </div>
          ) : (
            <ProductTable
              products={products}
              onEdit={(product) => setEditingProduct(product)}
              onDelete={handleDelete}
              deletingId={deletingId}
            />
          )}
        </div>
      </section>
    </main>
  );
}
