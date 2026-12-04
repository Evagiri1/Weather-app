# SkyCast - Multi-Page Weather App

## Project Description

SkyCast is a responsive, multi-page weather application developed using React. It allows users to check current weather information for different cities around the world.

Users can view temperature, humidity, and weather conditions. They can also switch between Celsius and Fahrenheit. The selected temperature preference is saved using browser Local Storage.

## Technologies Used

- React
- Vite
- JavaScript
- React Router DOM
- CSS
- OpenWeatherMap API
- Browser Local Storage

## Features

- Three pages: Home, About, and Contact.
- Navigation using React Router.
- Live weather information for five global cities.
- City selection using a dropdown menu.
- Temperature displayed in Celsius or Fahrenheit.
- Temperature preference saved using Local Storage.
- Contact form with Name, Email, and Message fields.
- Responsive design for different screen sizes.

## API Information

This application uses the OpenWeatherMap Current Weather Data API to retrieve live weather information.

The API provides:
- Temperature
- Humidity
- Weather conditions
- Weather icons

API Website: https://openweathermap.org/api

## Installation and Setup

The following commands are used to install and run the project:

1. Clone or download the project.
2. Open the project folder in the terminal.
3. Install the required dependencies:

   npm install

4. Create a `.env` file in the main project folder.
5. Add the OpenWeatherMap API key:

   VITE_WEATHER_API_KEY=your_api_key_here

6. Start the development server:

   npm run dev

7. Open the local URL displayed in the terminal.

## Environment Variables

The application requires an OpenWeatherMap API key to retrieve weather information.

The API key is stored in the `.env` file. This file is excluded from the GitHub repository to protect the key.

An `.env.example` file is included to show the required environment variable format.

## Project Structure

- components: Contains reusable React components.
- pages: Contains Home, About, and Contact pages.
- services: Handles weather API requests.
- App.jsx: Configures application routes.
- App.css: Contains application styling.

## Author

Eva Giri
