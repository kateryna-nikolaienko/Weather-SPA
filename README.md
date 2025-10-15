# Weather SPA (Next.js)

This is a **Weather SPA** built with Next.js, React, and Redux Toolkit.  
The app displays weather information for selected cities in interactive cards. It was created as a **test task for a React Developer position**.

## Features

- Display a list of cities as **weather cards**
  - Each card shows **basic weather info**: temperature, conditions, wind, etc.
  - Clicking a card flips it to show **detailed weather information**
  - Each card has a **Refresh button** to update the weather for that city
  - Cities can be **added or removed**. Adding a city fetches current weather automatically
- **Local storage persistence**
  - The list of cities is saved locally, so after a page reload, the previously added cities remain
  - Weather data is updated on reload
- Responsive design: fully **mobile-friendly**
- Styling: **SCSS** with modular structure
- Components are written in **functional style using hooks**
- **Error handling** for failed API requests

## Tech Stack

- **Next.js** – React framework for SPA and SSR capabilities
- **Redux Toolkit** – State management with slices and `createAsyncThunk`
- **redux-persist** – Persist city list in local storage
- **SCSS Modules** – Component-scoped styling
- **Jest + React Testing Library** – Unit and integration testing
- **OpenWeatherMap API** – Weather data

## Getting Started

Clone the repository and install dependencies:

````bash
git clone <repo-url>
cd weather-spa
npm install
# or
yarn install


## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
````

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
