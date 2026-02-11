# ERRAR - Equipment Rental Management App

A cross-platform mobile application for equipment rental management built with React Native and Expo. This application provides role-based access control for administrators, technicians, and general users.

## Features

### Role-Based Access Control
- **Admin**: Full access to dashboard, asset management, maintenance, assembly services, and purchase orders
- **Technician**: Access to rented assets, support tickets, and maintenance logs
- **General User**: View company information, success stories, portfolio, and equipment catalog

### Admin Features
- Dashboard with KPIs and analytics
- Asset management (view, edit location, responsible person)
- Maintenance contract management
- Assembly service management
- Purchase order management with document download

### Technician Features
- View assigned rented equipment
- Create and manage support tickets
- Update asset status and maintenance logs

### General User Features
- Company information and contact
- Success stories gallery
- Client portfolio showcase
- Equipment catalog with search and filter
- Direct WhatsApp contact

## Tech Stack
- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **State Management**: React Context
- **Storage**: JSON files (no database dependency)
- **Icons**: React Native Vector Icons
- **UI Components**: Custom styling with React Native

## Project Structure

```
errar-equipment-rental/
├── App.js
├── app.json
├── babel.config.js
├── package.json
├── README.md
└── src/
    ├── context/
    │   ├── AuthContext.js      # Authentication and user roles
    │   └── DataContext.js      # Data management and state
    ├── data/
    │   └── sampleData.json      # Sample data for all sections
    ├── navigation/
    │   ├── AppNavigator.js      # Main navigation controller
    │   ├── AuthStack.js         # Authentication screens
    │   ├── AdminNavigator.js    # Admin role navigation
    │   ├── TechnicianNavigator.js # Technician role navigation
    │   └── UserNavigator.js     # General user navigation
    └── screens/
        ├── auth/
        │   └── LoginScreen.js   # Login screen
        ├── admin/
        │   ├── AdminDashboard.js # Admin dashboard with KPIs
        │   ├── AssetsScreen.js   # Asset management
        │   ├── AssetDetailScreen.js # Asset details and editing
        │   ├── MaintenanceScreen.js # Maintenance contracts and tickets
        │   ├── AssemblyScreen.js # Assembly services
        │   ├── PurchaseOrdersScreen.js # Purchase orders
        │   └── CreateTicketScreen.js # Create tickets
        ├── technician/
        │   ├── TechnicianDashboard.js
        │   ├── RentedAssetsScreen.js
        │   ├── AssetDetailScreen.js
        │   ├── SupportTicketsScreen.js
        │   └── CreateSupportTicketScreen.js
        └── user/
            ├── UserHomeScreen.js
            ├── CompanyInfoScreen.js
            ├── SuccessStoriesScreen.js
            ├── PortfolioScreen.js
            ├── EquipmentCatalogScreen.js
            └── EquipmentDetailScreen.js
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Studio

### Setup

1. **Clone or create the project:**
```bash
npx create-expo-app errar-equipment-rental
cd errar-equipment-rental
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

4. **Run on specific platform:**
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## User Credentials

### Admin Account
- **Email**: admin@empresa.com
- **Password**: admin123

### Technician Account
- **Email**: tecnico@empresa.com
- **Password**: tech123

### General User Account
- **Email**: cliente@empresa.com
- **Password**: client123

## Customization

### Modifying Sample Data
Edit `src/data/sampleData.json` to customize:
- Company information
- Equipment catalog
- Success stories
- Portfolio items
- Assets
- Maintenance contracts
- Purchase orders

### Adding New Screens
1. Create the screen component in `src/screens/[role]/`
2. Add to the appropriate navigator in `src/navigation/`
3. Configure navigation options

### Styling
All styles are defined within each component using React Native StyleSheet. Colors follow the brand guidelines:
- Primary: `#1a237e` (Deep Blue)
- Secondary: `#2196F3` (Blue)
- Accent: `#FF9800` (Orange)

## Deployment

### iOS
1. Build the app: `eas build --platform ios`
2. Submit to App Store: `eas submit --platform ios`

### Android
1. Build the app: `eas build --platform android`
2. Submit to Play Store: `eas submit --platform android`

## Offline Support
The app uses JSON files for data storage, ensuring basic offline functionality. For enhanced offline support, consider implementing:
- AsyncStorage for user preferences
- Offline data caching
- Sync mechanisms when back online

## Security Considerations
- Currently uses hardcoded credentials for demo purposes
- In production, implement proper authentication with:
  - Secure backend API
  - JWT tokens
  - Encrypted storage
  - HTTPS enforcement

## Contributing
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License
This project is for demonstration purposes. Please ensure proper licensing for production use.

## Support
For questions or support, please contact the development team.
# appdemo
