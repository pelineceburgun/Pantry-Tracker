# 🥫 Pantry Tracker

A real-time pantry management web app built with **Next.js**, **Material-UI**, and **Firebase**. Track your stock levels, monitor expiry dates, and get instant alerts before anything runs out or goes bad.

---

## ✨ Features

### Inventory Management
- **Add, edit, and delete** pantry items through a clean dialog form
- Track **name, category, quantity, unit, minimum stock threshold, expiry date,** and **notes** for every item
- Changes sync instantly across all open tabs via Firebase real-time listener

### Smart Notifications
- **Expired** items trigger a red alert — act immediately
- **Expiring within 7 days** shows an orange warning with the exact number of days remaining
- **Low stock** alerts fire when quantity falls at or below your custom minimum threshold
- Every alert is individually **dismissible** so your dashboard stays clean

### Dashboard Stats
Four live summary cards at a glance:
| Card | What it shows |
|---|---|
| Total Items | Full pantry count |
| Healthy Stock | Items with no active alerts |
| Low Stock | Items at or below minimum |
| Expiring Soon | Items expiring within 7 days |

### Search & Filter
- **Search by name** — instant results as you type
- **Filter by category** — Dairy, Meat, Vegetables, Fruits, Grains, and more
- **Filter by alert type** — show only Low Stock or Expiring Soon items

### Responsive UI
- Full desktop layout with a top-bar **Add Item** button
- Mobile layout with a floating action button (FAB) in the bottom-right corner
- MUI DataGrid with pagination (10 / 25 / 50 rows per page)

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router) |
| UI Library | [Material-UI v5](https://mui.com/) + MUI X DataGrid |
| Backend & Database | [Firebase Firestore](https://firebase.google.com/docs/firestore) |
| Styling | Emotion (via MUI) + CSS |
| Date Utilities | [date-fns](https://date-fns.org/) |
| Language | JavaScript (ES2022+) |

---

## 📁 Project Structure

```
pantry-tracker/
├── src/
│   ├── app/
│   │   ├── layout.js               # Root layout — wraps app in MUI ThemeProvider
│   │   ├── page.js                 # Entry point — renders PantryPage
│   │   └── globals.css             # Global resets
│   ├── components/
│   │   ├── PantryPage.jsx          # Main page — state, Firebase hooks, orchestration
│   │   ├── PantryTable.jsx         # MUI DataGrid with search, filter, edit/delete actions
│   │   ├── AddEditItemDialog.jsx   # Form dialog for adding and editing items
│   │   ├── DeleteConfirmDialog.jsx # Confirmation dialog before deletion
│   │   ├── NotificationBar.jsx     # Dismissible alerts for expiry and low stock
│   │   ├── StatsCards.jsx          # Dashboard summary cards
│   │   └── ThemeRegistry.jsx       # MUI custom theme (colors, shape, typography)
│   ├── lib/
│   │   └── firebase.js             # Firebase app init (singleton pattern)
│   └── services/
│       └── pantryService.js        # Firestore CRUD + real-time onSnapshot subscription
├── .env.local                      # Your Firebase credentials (never committed)
├── .env.local.example              # Template for new contributors
├── .gitignore
├── next.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or later
- A [Firebase](https://console.firebase.google.com/) account (free Spark plan works)

### 1. Clone the repository

```bash
git clone https://github.com/pelineceburgun/Pantry-Tracker.git
cd Pantry-Tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Firebase

1. Go to [console.firebase.google.com](https://console.firebase.google.com) and create a new project
2. Navigate to **Build → Firestore Database** and click **Create database**
   - Choose **Start in test mode** for development
   - Select a region and click **Done**
3. Go to **Project Settings → General** and add a **Web app**
4. Copy the Firebase config object shown

### 4. Configure environment variables

Copy the example file and fill in your Firebase credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Item Fields Reference

| Field | Type | Description |
|---|---|---|
| Name | Text | Item name (required) |
| Category | Select | Dairy, Meat, Vegetables, Fruits, Grains, Beverages, Snacks, Condiments, Frozen, Other |
| Quantity | Number | Current amount in stock |
| Unit | Select | pcs, kg, g, L, mL, box, can, bag, bottle, pack |
| Min Stock | Number | Alert threshold — warns when quantity ≤ this value |
| Expiry Date | Date | Optional — triggers expiry alerts within 7 days |
| Notes | Text | Optional free-form notes |

---

## 🔒 Security

- Firebase credentials are stored in `.env.local` which is excluded from version control via `.gitignore`
- The `.env.local.example` file committed to the repo contains only placeholder values — never real credentials
- For production deployments, move Firestore security rules from test mode to authenticated rules

---

## 🏗 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server at localhost:3000 |
| `npm run build` | Build the app for production |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint checks |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
