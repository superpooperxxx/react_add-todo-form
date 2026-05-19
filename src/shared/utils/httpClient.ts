const BASE_URL = 'https://mate.academy/students-api';

const request = async <T>(path: string, init: RequestInit): Promise<T> => {
  const response = await fetch(BASE_URL + path, init);

  if (!response.ok) {
    throw new Error(`Error: ${response.statusText}`);
  }

  const data: T = await response.json();

  return data;
};

export const httpClient = {
  get: <T>(path: string, init: Omit<RequestInit, 'method' | 'body'> = {}) =>
    request<T>(path, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      ...init,
    }),
  post: <T>(
    path: string,
    data: unknown,
    init: Omit<RequestInit, 'method' | 'body'> = {},
  ) =>
    request<T>(path, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
      ...init,
    }),
  patch: <T>(
    path: string,
    data: unknown,
    init: Omit<RequestInit, 'method' | 'body'> = {},
  ) =>
    request<T>(path, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
      ...init,
    }),
  delete: <T>(path: string, init: Omit<RequestInit, 'method' | 'body'> = {}) =>
    request<T>(path, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      ...init,
    }),
};
