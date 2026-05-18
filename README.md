# Pulse Renders

Pulse Renders is a modern web application designed to provide an interactive and visually appealing user experience. This project leverages TypeScript, React, and Vite for a fast and efficient development workflow.

## Project Structure

The project is organized as follows:

```
index.html
metadata.json
package.json
tsconfig.json
vercel.json
vite.config.ts
api/
	chat.ts
	health.ts
src/
	App.tsx
	index.css
	main.tsx
	components/
		ChatWidget.tsx
		ContactSection.tsx
		FloatingImage.tsx
		RotatingText.tsx
		TiltImage.tsx
```

### Key Directories and Files

- **index.html**: The main HTML file for the application.
- **metadata.json**: Contains metadata for the project.
- **package.json**: Manages project dependencies and scripts.
- **tsconfig.json**: TypeScript configuration file.
- **vercel.json**: Configuration for deploying the app on Vercel.
- **vite.config.ts**: Configuration for Vite, the build tool.

#### API
- **api/chat.ts**: Handles chat-related API endpoints.
- **api/health.ts**: Provides health check endpoints.

#### Source Code
- **src/App.tsx**: The main React component.
- **src/index.css**: Global CSS styles.
- **src/main.tsx**: Entry point for the React application.
- **src/components/**: Contains reusable React components such as `ChatWidget`, `ContactSection`, `FloatingImage`, `RotatingText`, and `TiltImage`.

## Getting Started

### Prerequisites

Ensure you have the following installed:
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd Pulse-Renders
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

To start the development server:
```bash
npm run dev
```

This will start the Vite development server and you can view the app at `http://localhost:3000`.

### Build

To build the project for production:
```bash
npm run build
```

The build output will be located in the `dist` directory.

### Deployment

This project is configured to deploy on Vercel. Simply push your changes to the main branch and Vercel will automatically deploy the latest version.

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## License

This project is licensed under the MIT License. See the LICENSE file for details.

---

Happy coding!