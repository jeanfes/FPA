import {
  addProduct,
  deleteProduct,
  editProduct,
  getProductById,
  getProducts,
  verifyProductId,
} from '@/api/productsApi';
import type { ProductDTO } from '@/models/ProductDTO';

const fetchMock = jest.fn();

globalThis.fetch = fetchMock as unknown as typeof fetch;

beforeEach(() => {
  fetchMock.mockReset();
});

test('getProducts returns data array', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({ 
      data: [{ 
        id: 'uno', 
        name: 'Test',
        description: 'Test',
        logo: 'test.png',
        date_release: '2025-01-01T00:00:00.000Z',
        date_revision: '2026-01-01T00:00:00.000Z',
      }] 
    }),
  });

  const result = await getProducts();
  expect(result).toHaveLength(1);
  expect(result[0].date_release).toBe('2025-01-01');
});

test('getProductById returns product', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({ 
      id: 'uno', 
      name: 'Nombre',
      description: 'Test',
      logo: 'test.png',
      date_release: '2025-01-01T00:00:00.000Z',
      date_revision: '2026-01-01T00:00:00.000Z',
    }),
  });

  const result = await getProductById('uno');
  expect(result.id).toBe('uno');
  expect(result.date_release).toBe('2025-01-01');
});

test('verifyProductId returns boolean', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => true,
  });

  const result = await verifyProductId('uno');
  expect(result).toBe(true);
});

test('addProduct posts data', async () => {
  const dto: ProductDTO = {
    id: 'uno',
    name: 'Nombre',
    description: 'Descripcion larga',
    logo: 'logo.png',
    date_release: new Date('2025-01-01'),
    date_revision: new Date('2026-01-01'),
  };

  fetchMock.mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({ 
      data: {
        id: 'uno',
        name: 'Nombre',
        description: 'Descripcion larga',
        logo: 'logo.png',
        date_release: '2025-01-01T00:00:00.000Z',
        date_revision: '2026-01-01T00:00:00.000Z',
      }
    }),
  });

  const result = await addProduct(dto);
  expect(result.id).toBe('uno');
  expect(result.date_release).toBe('2025-01-01');
});

test('editProduct puts data', async () => {
  const dto: ProductDTO = {
    id: 'uno',
    name: 'Nombre',
    description: 'Descripcion larga',
    logo: 'logo.png',
    date_release: new Date('2025-01-01'),
    date_revision: new Date('2026-01-01'),
  };

  fetchMock.mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({ 
      data: {
        id: 'uno',
        name: 'Nombre',
        description: 'Descripcion larga',
        logo: 'logo.png',
        date_release: '2025-01-01T00:00:00.000Z',
        date_revision: '2026-01-01T00:00:00.000Z',
      }
    }),
  });

  const result = await editProduct('uno', dto);
  expect(result.id).toBe('uno');
  expect(result.date_release).toBe('2025-01-01');
});

test('deleteProduct calls delete', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({ message: 'ok' }),
  });

  await deleteProduct('uno');
  expect(fetchMock).toHaveBeenCalled();
});

test('deleteProduct handles 204', async () => {
  fetchMock.mockResolvedValue({
    ok: true,
    status: 204,
    json: async () => ({}),
  });

  await deleteProduct('uno');
  expect(fetchMock).toHaveBeenCalled();
});

test('getProducts throws on error with message', async () => {
  fetchMock.mockResolvedValue({
    ok: false,
    status: 400,
    json: async () => ({ message: 'BadRequest' }),
  });

  await expect(getProducts()).rejects.toThrow('BadRequest');
});

test('getProducts throws default on invalid json', async () => {
  fetchMock.mockResolvedValue({
    ok: false,
    status: 500,
    json: async () => {
      throw new Error('invalid');
    },
  });

  await expect(getProducts()).rejects.toThrow('Error de red');
});
