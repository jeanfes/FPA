import type { ProductDTO } from '@/models/ProductDTO';
import type { ProductInterface } from '@/models/ProductInterface';

const BASE_URL = 'http://localhost:3002';
const PRODUCTS_PATH = '/bp/products';

type ProductsResponse = {
  data: ProductInterface[];
};

type ProductResponse = {
  data: ProductInterface;
  message?: string;
};

type MessageResponse = {
  message?: string;
};

async function request<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...init,
  });

  if (!response.ok) {
    let message = 'Error de red';
    try {
      const data = (await response.json()) as { message?: string };
      if (data?.message) {
        message = data.message;
      }
    } catch {
      message = 'Error de red';
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return {} as T;
  }

  return (await response.json()) as T;
}

function normalizeProduct(product: ProductInterface): ProductInterface {
  const normalizeDate = (date: string): string => {
    if (!date) return date;
    const tIndex = date.indexOf('T');
    return tIndex > 0 ? date.substring(0, tIndex) : date;
  };

  return {
    ...product,
    date_release: normalizeDate(product.date_release),
    date_revision: normalizeDate(product.date_revision),
  };
}

export async function getProducts(): Promise<ProductInterface[]> {
  const data = await request<ProductsResponse>(`${BASE_URL}${PRODUCTS_PATH}`);
  return data.data.map(normalizeProduct);
}

export async function getProductById(id: string): Promise<ProductInterface> {
  const product = await request<ProductInterface>(`${BASE_URL}${PRODUCTS_PATH}/${id}`);
  return normalizeProduct(product);
}

export async function verifyProductId(id: string): Promise<boolean> {
  return request<boolean>(`${BASE_URL}${PRODUCTS_PATH}/verification/${id}`);
}

export async function addProduct(dto: ProductDTO): Promise<ProductInterface> {
  const data = await request<ProductResponse>(`${BASE_URL}${PRODUCTS_PATH}`, {
    method: 'POST',
    body: JSON.stringify(dto),
  });
  return normalizeProduct(data.data);
}

export async function editProduct(
  id: string,
  dto: ProductDTO,
): Promise<ProductInterface> {
  const data = await request<ProductResponse>(`${BASE_URL}${PRODUCTS_PATH}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(dto),
  });
  return normalizeProduct(data.data);
}

export async function deleteProduct(id: string): Promise<void> {
  await request<MessageResponse>(`${BASE_URL}${PRODUCTS_PATH}/${id}`, {
    method: 'DELETE',
  });
}
