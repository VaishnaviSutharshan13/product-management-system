import { Product } from '@/lib/types';
import { useEffect, useState } from 'react';

type ProductFormValues = {
  name: string;
  description: string;
  price: string;
};

type ProductFormProps = {
  initialProduct?: Product | null;
  onSubmit: (values: { name: string; description: string; price: number }) => Promise<void>;
  onCancelEdit?: () => void;
  loading?: boolean;
};

export function ProductForm({
  initialProduct,
  onSubmit,
  onCancelEdit,
  loading = false,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductFormValues>({
    name: '',
    description: '',
    price: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialProduct) {
      setValues({
        name: initialProduct.name,
        description: initialProduct.description,
        price: String(initialProduct.price),
      });
    } else {
      setValues({ name: '', description: '', price: '' });
    }
  }, [initialProduct]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const parsedPrice = Number(values.price);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setError('Price must be a valid non-negative number.');
      return;
    }

    try {
      await onSubmit({
        name: values.name.trim(),
        description: values.description.trim(),
        price: parsedPrice,
      });

      if (!initialProduct) {
        setValues({ name: '', description: '', price: '' });
      }
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Failed to save product.',
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <h2 className="text-lg font-semibold text-slate-900">
        {initialProduct ? 'Update Product' : 'Create Product'}
      </h2>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Name</label>
        <input
          type="text"
          value={values.name}
          onChange={(event) => setValues((prev) => ({ ...prev, name: event.target.value }))}
          placeholder="MacBook Pro"
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Description</label>
        <textarea
          value={values.description}
          onChange={(event) =>
            setValues((prev) => ({ ...prev, description: event.target.value }))
          }
          placeholder="Laptop for development"
          required
          rows={3}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Price</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={values.price}
          onChange={(event) => setValues((prev) => ({ ...prev, price: event.target.value }))}
          placeholder="1499.99"
          required
        />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-white hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Saving...' : initialProduct ? 'Update' : 'Create'}
        </button>

        {initialProduct && onCancelEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="border border-slate-300 text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
