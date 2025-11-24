# Astrology Playground

An interactive web application for exploring Vedic astrology concepts. This tool allows users to generate and analyze astrological charts, providing deep insights into planetary positions and their influences.

## Features

- **Birth Chart Generation:** Create a natal (Rashi) chart based on birth date, time, and location.
- **Divisional Charts (Amshas):** Generate various divisional charts (like Navamsha D9) to analyze specific areas of life.
- **Transit Charts:** View the current positions of planets in transit and compare them with the birth chart.
- **Vimsottari Dasha:** Calculate and display the Vimsottari Dasha periods to understand planetary cycles.
- **Ashtakavarga System:**
    - Calculate and display Bhinna Ashtakavarga and Sarvashtakavarga scores.
    - View Sarvashtakavarga values directly in the divisional charts.
    - Color-coded tables for easy analysis.
- **Interactive Charts:** Drag and drop planets onto the chart to see how their positions affect calculations.
- **Detailed Information:** Get detailed attributes for each planet, sign (Rasi), house (Bhava), and star (Nakshatra).
- **Multi-language Support:** The application supports multiple languages for a more inclusive experience.

## Technologies Used

- **Frontend:** [Next.js](https://nextjs.org), [React](https://reactjs.org), [TypeScript](https://www.typescriptlang.org), [Tailwind CSS](https://tailwindcss.com)
- **Astrological Calculations:** [swisseph-v2](https://www.npmjs.com/package/swisseph-v2)
- **Drag and Drop:** [DND Kit](https://dndkit.com)
- **Testing:** [Jest](https://jestjs.io)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have [Node.js](https://nodejs.org/en/) and npm installed on your machine.

### Installation & Running

1.  Clone the repo.
2.  Install NPM packages:
    ```sh
    npm install
    ```
3.  Run the development server:
    ```sh
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Author

**Sateesh Gampala**

## License

This project is licensed under the MIT License.