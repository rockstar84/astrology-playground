# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased] - 2025-11-24

### Added
- Copyright notice in the footer with the author's name.
- Sarvashtakavarga values are now displayed in the divisional charts (D1 and D9).
- Color coding for planets in the Ashtakavarga table for better readability.
- A "House" column to the Ashtakavarga table to show which house each planet is in.
- The Ashtakavarga feature, including Sarvashtakavarga and Bhinna Ashtakavarga calculations and a dedicated UI panel.
- Vimsottari Dasha calculation and display panel.
- A transit chart feature to see current planetary positions.
- Identification and display of planet combustion status.
- Calculation of planet positions based on birth date, latitude, and longitude via an API.
- Generation of various Amsha (divisional) charts based on user selection.
- Display of the star (Nakshatra) for retrograde planets in the chart.
- Jest test cases for ensuring the accuracy of astrological calculations.
- An editable location field for planets in the details panel.
- Rasi attributes data for detailed sign information.
- A language translation feature to support multiple languages.
- Display of retrograde status for planets in the chart.
- The initial project structure with Next.js.

### Changed
- The Ashtakavarga table is now ordered to start from the first house (Lagna).
- Refactored the house analysis logic for better performance and accuracy.
- Improved the readability and maintainability of the `ChartDetails` component.
- Refactored Rasi attributes and translation handling.
- Updated UI labels for better clarity and changed the default period in the `TransitForm`.
- Several code refactoring efforts to improve the overall structure and maintainability.
- Enhanced the planetary calculation logic and related UI components.
- Made the interactions with different charts more distinct and intuitive.
- The appearance of draggable planets is now transparent for a better user experience.
- Improved the logic for adding Rahu and Ketu to the charts.
- Expanded and improved translations, and added more attributes for rasi, house, planet, and star.

### Fixed
- Corrected an issue where planets were not being placed correctly in the Pisces sign.
- Resolved several typing warnings to improve code quality.
- Addressed and fixed various minor bugs and defects throughout the application.
