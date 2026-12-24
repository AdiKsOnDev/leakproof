# Changelog

Notable changes to the Leakproof website. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- ESLint for code checks and formatting
- Lint and build checks on pull requests, and a lint step before each deploy
- README and changelog

### Changed

- npm is the only package manager, matching the deploy workflow

### Removed

- Styles and components left over from retired pages
- Compiled Vite config files, which the build no longer writes to the project root

### Security

- Updated React Router to resolve known vulnerabilities

## [0.1.0] - 2026-12-24

The site as first documented here, covering all work since 20 August 2026.

### Added

- Home, services, about, contact and blog pages
- Work index and case studies for SentimentAI, Floria, Tourismia.AE and Oraine Events
- Animated homepage intro, scroll reveals, page transitions and smooth scrolling, with reduced-motion support
- Contact form connected to Formspree
- Prerendered pages with their own metadata, social preview image and sitemap
- Automatic deployment to GitHub Pages

### Changed

- Service pages are combined into a single overview

### Removed

- Solutions and industry pages

### Fixed

- URLs of retired pages redirect to the services page instead of returning a 404
