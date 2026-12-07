# Bakgrundsnotiser (push)

Koden är färdig men **inte driftsatt**. Servern är en Supabase edge function som en cron-rad anropar varje minut.
Gratisplanen räcker (ca 43 000 anrop per månad).

## 1. Skapa VAPID-nycklar
```
npm run vapid
```
Den publika nyckeln läggs i frontend, den privata är hemlig.

## 2. Supabase (gratis projekt)
Använd ett befintligt projekt (återställ det pausade) eller skapa ett nytt. Kolla kostnaden innan.

1. Kör `supabase/migrations/20261207000000_push.sql` (SQL-editorn eller `supabase db push`).
2. Lägg secrets (Dashboard → Edge Functions → Secrets):
   - `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` (från steg 1)
   - `VAPID_SUBJECT` = `mailto:din@epost.se`
   - `CRON_SECRET` = ett långt slumpmässigt värde
3. Deploya funktionen utan JWT-krav (klienten är anonym, `/tick` skyddas av `CRON_SECRET`):
   ```
   supabase functions deploy push --no-verify-jwt
   ```
4. Slå på tilläggen `pg_cron` och `pg_net` (Database → Extensions) och kör:
   ```sql
   select cron.schedule('bon-push-tick', '* * * * *', $$
     select net.http_post(
       url := 'https://<PROJEKT-REF>.supabase.co/functions/v1/push/tick',
       headers := jsonb_build_object('x-cron-secret', '<CRON_SECRET>', 'Content-Type', 'application/json'),
       body := '{}'::jsonb
     );
   $$);
   ```

## 3. Frontend (Vercel)
Lägg dessa som miljövariabler och bygg om:
```
VITE_VAPID_PUBLIC_KEY=<publika nyckeln>
VITE_PUSH_URL=https://<PROJEKT-REF>.supabase.co/functions/v1/push
```

## 4. På iPhone
Öppna sidan i Safari → Dela → *Lägg till på hemskärmen* → öppna appen därifrån → fliken **Tider** →
*Tillåt notiser* → *Slå på bakgrundsnotiser*.

## Vad skickas?
Bara för bönor satta till **Notis** eller **Båda** (förvarning + bönetid). **Larm** med bildkontroll kräver att appen
är öppen. En push-notis kan inte spela larmljud, men trycker du på den öppnas appen och larmet visas.

## Test
`supabase/functions/push/due.ts` är ren logik. Kör t.ex.:
`node --experimental-strip-types -e "import('./supabase/functions/push/due.ts').then(m=>console.log(m.dueNotifications({alerts:{fajr:'both',dhuhr:'both',asr:'both',maghrib:'both',isha:'both'},prewarn:15},new Date())))"`
