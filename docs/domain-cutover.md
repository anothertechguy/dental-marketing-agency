# Domain Cutover — mymilliondollarpractice.com → GitHub Pages

_Staged Nov 3, 2026. Current state (verified): domain is registered at
GoDaddy (ns07/ns08.domaincontrol.com), resolving to GoDaddy forwarding IPs
(13.248.243.5 / 76.223.105.230) and serving an **empty GoDaddy Website
Builder placeholder**. The real site lives on GitHub Pages._

## Step 1 — Sean, in GoDaddy (≈5 minutes)

GoDaddy → My Products → mymilliondollarpractice.com → **DNS**:

1. **Delete** the existing A records pointing at 13.248.243.5 /
   76.223.105.230 (and disable any "Forwarding" / Website Builder
   connection on the domain).
2. **Add four A records** — Name `@`, TTL default, values:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. **Add/replace the `www` record** with a CNAME — Name `www`, value
   `anothertechguy.github.io`
4. While in there (per the original security plan): turn ON domain lock;
   enable DNSSEC if offered.

## Step 2 — tell Claude "DNS is done" and I run the GitHub side

1. Set the custom domain on Pages
   (`gh api -X PUT repos/anothertechguy/dental-marketing-agency/pages
   -f 'cname=mymilliondollarpractice.com'`), wait for DNS check.
2. Flip the workflow build to root base (remove `VITE_BASE` from
   `.github/workflows/deploy.yml`) and push — canonicals, sitemap, and OG
   URLs already point at the domain, so everything becomes self-consistent.
3. Enforce HTTPS once the certificate provisions (minutes to ~1 hour).
4. Verify: domain serves the site with assets 200, github.io redirects to
   the domain, deep links + favicon work, then submit the sitemap in
   Search Console.

## Why not done preemptively

Setting the Pages custom domain before DNS moves would make the working
github.io URL redirect toward a domain that still serves GoDaddy's
placeholder — breaking the only good demo link. Order matters: DNS first.
