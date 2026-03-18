# IgChart

A .NET 9 Razor Pages application with Infragistics WebComponents Charts integration.

## Description

This project demonstrates the use of Infragistics Ignite UI for WebComponents Charts in a Razor Pages application. It includes TypeScript support with Webpack bundling for efficient client-side code management.

## Prerequisites

- .NET 9 SDK
- Node.js (v18 or higher)
- npm

## Installation

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd igChart
   ```

2. Restore .NET dependencies:
   ```bash
   dotnet restore
   ```

3. Install npm packages:
   ```bash
   npm install
   ```

## Building the Project

1. Build the TypeScript/JavaScript bundle:
   ```bash
   npm run build
   ```

2. Build the .NET project:
   ```bash
   dotnet build
   ```

## Running the Application

1. Build the client-side code:
   ```bash
   npm run build
   ```

2. Run the application:
   ```bash
   dotnet run
   ```

3. Open your browser and navigate to the URL shown in the console (typically `https://localhost:5001` or `http://localhost:5000`)

## Development

To watch for TypeScript changes during development:
```bash
npm run watch
```

## Technologies Used

- **Backend**: ASP.NET Core 9.0 (Razor Pages)
- **Frontend**: TypeScript, Webpack
- **Charting**: Infragistics Ignite UI for WebComponents Charts 7.0.0
- **Date/Time**: Luxon

## Project Structure

- `Pages/` - Razor Pages
- `src/` - TypeScript source files
- `wwwroot/` - Static files (CSS, compiled JavaScript)
- `webpack.config.js` - Webpack configuration
- `tsconfig.json` - TypeScript configuration

## License

[Your License Here]
