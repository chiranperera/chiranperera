/* The public address of this site. chiranperera.com is not pointing here
   yet, so default to the Vercel address; set NEXT_PUBLIC_SITE_URL on Vercel
   once the custom domain works. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://chiranperera.vercel.app").replace(/\/$/, "");
