import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type CustomRequestInit = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

export async function fetcher<T>(
  url: string,
  options: CustomRequestInit = {}
): Promise<T> {
  const {
    method = 'GET',
    headers: customHeaders = {},
    body,
    ...remainingProps
  } = options;

  const config: RequestInit = {
    method,
    headers: {
      'Content-Type':
        (customHeaders as Record<string, string>)['Content-Type'] ??
        'application/json',
      ...customHeaders,
    },
    ...remainingProps,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(url, config);

  if (!response.ok) {
    const text = (await response.text()) || 'Ha ocurrido un error';
    throw new Error(text);
  }

  return (await response.json()) as T;
}
