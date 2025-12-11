import { getRequestConfig } from 'next-intl/server';
import { headers } from 'next/headers';

export default getRequestConfig(async () => {
  const resolvedHeaders = await headers();
  const locale = resolvedHeaders.get('X-NEXT-INTL-LOCALE');

  if (!locale) {
    throw new Error('Locale is required but was not provided.');
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
