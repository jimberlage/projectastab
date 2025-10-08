This is a [Next.js](https://nextjs.org) project, for showing the status of job applications for underserved new graduates.

## Getting Started

First, run the development server:

```bash
npm i # Skip if you have already done this!

npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You should see something like this:

![screenshot of running app](/Screenshot%202025-10-08%20at%2011.11.24 AM.png)

## Structure

- [app](src/app/)
  - Stores Next.js pages.
- [components](src/components/)
  - Contains reusable UI components; abstract shared components to here.  Our design system, [shadcn/ui](https://ui.shadcn.com/), places base components under `src/components/ui`.
- [lib](src/lib/)
  - Contains helper functions, including client methods to access the API.  (Right now all API calls are faked.)
- [types](src/types/)
  - Contains generic types that are useful across the app, like `Application`, as well as API request and response types.

## Colors

Project Basta's main three colors are

- #0a363f (Dark blue)
- #fadc4b (Yellow)
- #f071c1 (Pink)
