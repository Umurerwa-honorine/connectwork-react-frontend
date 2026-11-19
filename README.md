# ConnectWork React version

This is the separate React implementation. The original HTML/CSS/JavaScript app remains in the parent folder and is not changed by this version.

## Run locally

1. Install Node.js (LTS) if it is not already installed.
2. In a terminal, change directory to `react-version`.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.

Run `npm run build` to create a production build in `react-version/dist`.

This demo keeps accounts, jobs, applications, profile information, and contact messages in browser local storage. It is for demonstration only; it does not provide server-side authentication or data synchronization.

The jobs pages include a broader set of sample listings across several categories, plus a student part-time filter with sample hourly-paid roles. Clients can also choose “Student part-time / hourly” when posting a job; these listings are grouped under Student Part-Time and show pay per hour.

The Pricing page presents a proposed one-time RWF 5,000 job-seeker access fee. It is a presentation-only mockup: payment processing is not connected, and browsing and applying remain unrestricted.
