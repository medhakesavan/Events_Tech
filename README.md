# Evently - Premium Event Management System

Evently is a full-stack event management platform built with Node.js, Express, MongoDB, and React. It features a premium, minimal UI with dark mode and aurora gradients.

## 🚀 Features

- **Authentication:** JWT-based login and signup.
- **Event Hosting:** Create, edit, and delete events with custom slugs.
- **Ticketing:** Free and paid ticket options with seat limits and waitlists.
- **Attendee Management:** Host dashboard to view, approve, and export attendee lists.
- **Public Event Page:** Clean, shareable public page for each event with RSVP forms.
- **Payments:** Stripe integration for paid events.
- **QR Check-in:** QR code generation for event entry verification.
- **Analytics:** Host-specific statistics on total attendees, tickets, and revenue.

## 🛠 Tech Stack

- **Backend:** Node.js, Express, MongoDB (Mongoose)
- **Frontend:** React (Vite), Framer Motion, Lucide Icons, Vanilla CSS
- **Utilities:** Nodemailer, Stripe, QR Code, Export-from-JSON

## 📦 Getting Started

### 1. Prerequisite
- Node.js (v16+)
- MongoDB (Running locally or MongoDB Atlas)

### 2. Backend Setup
1. Navigate to `/backend`.
2. Run `npm install`.
3. Create a `.env` file based on `.env.example`.
4. Add your MONGODB_URI and JWT_SECRET.
5. Run `npm run dev` (starts on port 5000).

### 3. Frontend Setup
1. Navigate to `/frontend`.
2. Run `npm install`.
3. Run `npm run dev` (starts on port 5173).

## 💡 Usage

1. **Sign up** as a host.
2. **Create an Event** with details, ticketing options, and location.
3. **Share the Event URL** with attendees.
4. **Manage Attendance** from your dashboard.
5. **Check-in Attendees** using the QR scan feature in the dashboard.

## 🎨 Design Philosophy
- **Aesthetic:** Dark, minimal, and glassmorphic.
- **Palette:** Deep blacks (#0a0a0c), soft violets, and aurora gradients.
- **Typography:** Outfit for headings, Inter for body.

---
Built with ❤️ by Antigravity
