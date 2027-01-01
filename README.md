# Apexlane: a complex dashboard UI built on mock data

Apexlane is a fleet management dashboard made with Next.js, TypeScript, Tailwind CSS and shadcn/ui. It has **no backend**. The repo shows how to design and develop a complex, realistic dashboard from mock data alone, so the interface can be finished before an API exists.

**[Live demo](https://voyagerpro.netlify.app/)** · [How the mock data works](#how-the-mock-data-works) · [Run it](#run-it) · [Connect a real API](#connect-a-real-api)

![Apexlane dashboard in light theme](src/app/opengraph-image.png)

## What you can learn from it

- **Mock data that behaves like real data.** Drivers, vehicles, routes, trips and reports point to each other by id, so every page tells the same story.
- **Dates that never get old.** The mock dates move forward with the calendar, so there are always recent trips, late departures and licences about to expire.
- **A service layer between data and UI.** It joins the mock rows and works out statuses, delays and totals, so most components only show finished rows.
- **Static pages with live parts.** Every page is prerendered, and only what depends on the visitor's date and time zone waits for the browser.
- **The hard parts of a dashboard.** Tables with search, sorting, filters and paging, charts, a street map, detail dialogs, Excel export, dark theme and small screens.

## Screenshots

| Home, dark theme                                                                         | Live Maps                                                                           |
| ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| ![Home page in dark theme with trips, routes and fleet costs](docs/images/home-dark.png) | ![Street map of Hyderabad with drivers and their routes](docs/images/live-maps.png) |

![Drivers page with a driver profile, licence states and a table](docs/images/drivers.png)

## Pages

| Page                                           | What it shows                                                                            |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Home                                           | Drivers on the road, late trips, a route diagram, a departure timeline and service costs |
| Live Maps                                      | Each driver's last position on a street map, with phone battery and signal               |
| Active Routes                                  | Speed on each route against its limit                                                    |
| Drivers                                        | Licence states, safety and on-time scores, recent activity                               |
| Vehicles                                       | Insurance and pollution papers on a 12 month scale                                       |
| Trips                                          | Planned, actual and arrival times, with delays                                           |
| Trip Activity, Trip Alerts, Fuel & Maintenance | Reports by date range, with charts and Excel export                                      |
| Sign in                                        | A demo screen with a pixel gradient that reacts to the pointer                           |

## How the mock data works

```text
src/constants/   mock rows: drivers, vehicles, routes, trips, GPS, fuel, maintenance, alerts
      │          shiftMockDates() moves every date close to today
      ▼
src/services/    joins the rows by id and works out statuses, delays and totals
      ▼
src/app/         pages and components show the finished rows
```

**1. Write rows the way an API would return them.** They are typed, they use ids to point to each other, and some of them have problems on purpose: a low battery, a late departure, an expired licence.

**2. Keep the dates fresh.** The rows were written for one day in 2024. [`shiftMockDates`](src/utils/shiftMockDates.ts) moves them so that day is always yesterday:

```ts
export const TripsMock: Trip[] = shiftMockDates<Trip>([
  {
    id: 1,
    driver: 1,
    vehicle: 1,
    route: 4,
    scheduled_start_time: '2024-11-30T08:00:00Z',
    // ...
  },
]);
```

**3. Put the logic in services.** [`src/services`](src/services) joins a trip to its driver, vehicle and route. The map page and the driver portraits are exceptions: they read the mock files directly.

**4. Let the browser print the dates.** A prerendered page does not know the visitor's day or time zone. [`ClientOnly`](src/components/common/client-only.tsx) wraps those values, and everything around them stays static.

## Run it

You need Node.js 24. There are no environment variables to set.

```bash
git clone https://github.com/manju1807/trip-management-app.git
cd trip-management-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command              | What it does                |
| -------------------- | --------------------------- |
| `npm run build`      | Production build            |
| `npm test`           | Unit tests                  |
| `npm run lint`       | Biome lint and format check |
| `npm run type-check` | TypeScript check            |

## Connect a real API

1. Make the functions in `src/services` fetch from your API and return the same row types.
2. Load the data before the pages use it, in a server component or with a data fetching library. The functions are synchronous today.
3. Remove `shiftMockDates`, since real dates are already current.
4. Choose how fresh each page must be, for example with `revalidate` in Next.js.

## Built with

[Next.js 16](https://nextjs.org) (App Router), [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org), [Tailwind CSS 4](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com), [TanStack Table](https://tanstack.com/table), [MapLibre GL](https://maplibre.org) with [mapcn](https://www.mapcn.dev), [anime.js](https://animejs.com), [Magic UI](https://magicui.design), [ExcelJS](https://github.com/exceljs/exceljs), [Lucide](https://lucide.dev) and [Biome](https://biomejs.dev).

## What is not real

- All people, vehicles and trips are made up.
- Signing in and out is a demo. It only sets a cookie and protects nothing.
- Positions on the map do not update. They are the last positions in the mock data.

## License

[MIT](LICENSE). Made by [Manjunath R](https://github.com/manju1807).
