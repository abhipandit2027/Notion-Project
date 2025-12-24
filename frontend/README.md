# Frontend - Notion Fest 2025

React application with Vite for the event registration system.

## Features

- **Registration Form**: Clean, accessible form with validation
- **Real-time Updates**: Shows remaining seats and prevents registration when full
- **Ticket Generation**: QR code generation with participant details
- **Download Options**: PNG and PDF ticket downloads
- **Error Handling**: User-friendly error messages and loading states
- **Responsive Design**: Works on desktop and mobile devices

## Architecture

### Component Structure

```
src/
├── components/
│   ├── RegistrationForm.jsx  # Main registration form
│   └── TicketDisplay.jsx     # Ticket with QR code
├── api/
│   └── registration.js       # API calls to backend
├── utils/
│   └── ticketDownload.js     # PNG/PDF generation
└── App.jsx                   # Main application
```

### Key Design Decisions

1. **No Client-side Business Logic**: All validation and processing happens on the backend
2. **Optimistic UI Updates**: Form disables during submission to prevent double-submit
3. **Error Boundaries**: Graceful error handling with user-friendly messages
4. **Accessibility**: Proper labels, focus management, and keyboard navigation

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## API Integration

The frontend communicates with the backend API through:

- `POST /api/register` - Submit registration
- `GET /api/event/:eventId` - Get event details and remaining seats
- `GET /api/ticket/:registrationId` - Get ticket details for QR generation

## Ticket Generation

### QR Code
- Encodes the registration ID for event verification
- Generated using the `qrcode` library
- 200x200px with proper contrast

### Download Formats
- **PNG**: High-quality image using html2canvas
- **PDF**: A4 landscape format using jsPDF
- Both maintain exact visual fidelity to the displayed ticket

## Error Handling

The application handles these scenarios:
- Network failures during registration
- Event full scenarios
- Duplicate email registrations
- Invalid form input
- QR code generation failures

## Build

```bash
npm run build
```

Builds the app for production to the `dist` folder.