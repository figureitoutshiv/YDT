# YourTripDost

YourTripDost is an inquiry-based travel planning website for Path Explorer Pvt Ltd. It uses Next.js App Router, TypeScript, Supabase Auth, and Supabase Postgres.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Connect Supabase

1. Create a Supabase project.
2. In the project SQL Editor, run [`supabase/setup.sql`](supabase/setup.sql).
3. Copy the Project URL and publishable key from the Supabase Connect dialog into a local `.env.local` file:

   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. In Supabase Authentication, create an account for the first team admin. Then run the commented seed statement at the bottom of `supabase/setup.sql`, replacing the email with that account’s email. There is no public admin registration.
5. Add the same Supabase URL and publishable key to the Vercel project’s environment variables for Production, Preview, and Development. Set `NEXT_PUBLIC_SITE_URL` to the deployed site URL.

The schema enables Row Level Security. Visitors can submit trip inquiries and contact messages. Only users explicitly added to `admin_users` can read those records or update inquiry status. The app does not use a service-role key.

Trip inquiries and contact messages are stored in Supabase. Destinations, itineraries, and FAQ content remain code-managed; the admin content editor is still a preview.

## Upgrade existing Supabase projects

Before deploying the source-aware enquiry form, run [the additive trip inquiry source migration](supabase/migrations/20261230000001_trip_inquiry_source.sql) in the intended Supabase SQL Editor. It adds three nullable fields without changing existing records or RLS policies. Fresh projects already have these fields in setup.sql. Staff can see the original destination or itinerary separately from the traveller’s edited choices.

Run the isolated source mapping regression checks with `node --test tests/trip-source.test.mjs` after installing dependencies. In staging, open Udaipur → Plan a trip here, verify Rajasthan/Udaipur are preselected, change fields, go forward and back, and submit synthetic contact details. Confirm the staff record shows edited choices and the original source. Repeat from Palaces of Rajasthan (no forced city), and test a direct inquiry. Verify a failed save does not redirect and preserves inputs.
