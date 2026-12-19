
# MRIDA

Measure. Restore. Regenerate.

A soil-health assessment and restoration decision-support
prototype for smallholder farmers.

Developed by Team SASYA for the El Niño Hackathon 2026.

## Problem Statement

PS 2.2 - Soil Health Indexing and Restoration.

Farmers often lack accessible soil-health information
and affordable, practical restoration guidance.

MRIDA aims to simplify this decision-making process.

## Features

- Interactive farmer-friendly interface
- Marathi, Hindi and English language support
- Experimental soil-health assessment
- Missing measurement and uncertainty assessment
- Climate stress simulation
- Budget-constrained restoration planning
- Scientific expert mode
- Printable restoration guidance
- Offline operation

## Regional Reference

Balapur, Akola, Maharashtra.

Historical soil measurements from the 2019 PDKV study:

| Parameter | Mean value |
|---|---:|
| Organic carbon | 5.88 g/kg |
| Soil pH | 8.03 |
| Electrical conductivity | 0.30 dS/m |

These are historical tehsil averages, not current
measurements of an individual farm.

## Technical Implementation

MRIDA uses HTML, CSS and JavaScript.

The restoration engine compares possible combinations
of five interventions within the available budget.

No external API or server is required for the
intended offline operation.

## Running the Project

1. Download all project files.
2. Keep them in the same folder.
3. Open index.html in Chrome or Edge.

## Project Structure

- index.html - Application interface
- style.css - Visual design
- engine.js - Assessment and optimization
- language.js - Language dictionary
- app.js - Application logic
- test.html - Software testing
- README.md - Documentation

## Scientific Reference

Katkar, R. N., Lakhe, S. R., Hadole, S. S.
and Sarap, P. A. (2019).

Assessment of Spatial Variability of Major and
Micro Nutrients in Soils of Akola District of
Maharashtra, India.

PKV Research Journal, Volume 43(1).

## Limitations

- Soil-health scoring weights are experimental.
- Intervention costs are planning estimates.
- Climate scenarios are illustrative, not forecasts.
- Restoration benefits require field validation.
- Historical averages cannot replace soil testing.
- Integrated software testing is pending.

MRIDA provides preliminary decision support and
does not replace professional agricultural advice.

## Development

Team SASYA developed this hackathon prototype
with AI-assisted programming and research support.

## Team

- Sparsh
- Aakash
- Shreyash
- Yash

El Niño Hackathon 2026
TGPCET, Nag