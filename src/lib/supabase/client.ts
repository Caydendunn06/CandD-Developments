import { createBrowserClient } from '@supabase/ssr';

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          if (typeof document === 'undefined') return undefined;

          const cookies = document.cookie.split(';');
          for (const cookie of cookies) {
            const [cookieName, ...cookieValue] = cookie.trim().split('=');
            if (cookieName === name) {
              return decodeURIComponent(cookieValue.join('='));
            }
          }
          return undefined;
        },
        set(name: string, value: string, options: any) {
          if (typeof document === 'undefined') return;

          let cookie = `${name}=${encodeURIComponent(value)}`;

          if (options?.maxAge) {
            cookie += `; max-age=${options.maxAge}`;
          }

          cookie += `; path=${options?.path || '/'}`;

          if (options?.domain) {
            cookie += `; domain=${options.domain}`;
          }

          if (options?.sameSite) {
            cookie += `; samesite=${options.sameSite}`;
          } else {
            cookie += '; samesite=lax';
          }

          if (options?.secure !== false) {
            cookie += '; secure';
          }

          document.cookie = cookie;
          console.log('Cookie set:', name, 'path:', options?.path || '/');
        },
        remove(name: string, options: any) {
          if (typeof document === 'undefined') return;

          this.set(name, '', {
            ...options,
            maxAge: 0,
          });
        },
      },
    }
  );
}
