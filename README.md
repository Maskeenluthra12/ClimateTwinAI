# 🌍 ClimateTwin AI

AI-powered Digital Twin Platform for Climate Intelligence

## Features

- Interactive Climate Dashboard
- India Climate Map
- Rainfall Prediction
- Flood Risk Assessment
- AI Confidence Score
- Climate Analytics
- Scenario Simulator

## Tech Stack

Frontend:
- React
- Vite
- Leaflet
- Chart.js

Backend:
- FastAPI
- Python

Machine Learning:
- Scikit-Learn
- Pandas
- NumPy

Data Source
- IMD Gridded Climate Dataset

## Architecture

                IMD Dataset
                     │
                     ▼
           Data Preprocessing
                     │
                     ▼
            Machine Learning
                     │
                     ▼
             FastAPI Backend
                     │
         ┌───────────┴───────────┐
         ▼                       ▼
  Prediction API         Analytics API
         │
         ▼
     React Dashboard
         │
         ▼
 Leaflet Climate Map



## Future Work

- Satellite integration
- Live IMD API
- ISRO Bhuvan integration
- District-level prediction
