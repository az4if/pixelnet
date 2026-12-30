# PixelNet

Retro AMOLED network checker on Cloudflare Workers.

## Run locally
    npx wrangler dev
(IP details can be blank or fake locally.)

## Git deploy
1. Create an empty GitHub repo, then:

       git init -b main
       git add .
       git commit -m "PixelNet"
       git remote add origin https://github.com/YOU/pixelnet.git
       git push -u origin main

2. Cloudflare dashboard > Workers & Pages > Create > import the repo.
   Keep the deploy command `npx wrangler deploy`. Worker name must be `pixelnet`.
3. Every push to main now redeploys.
4. Optional: add your own subdomain under the Worker's Settings > Domains & Routes.

## Notes
- "Ping" is HTTPS request time, not ICMP (browsers can't send ICMP).
- DNS lookup uses DNS-over-HTTPS, so it doesn't test your system resolver.
- A speed test can use a lot of data, especially on fast connections.
