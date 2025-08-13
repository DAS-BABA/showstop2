# ShowStop - Event Booking Platform

A modern, responsive event booking platform built with HTML, CSS, JavaScript, and Firebase. ShowStop allows users to discover, create, and book events with a beautiful, user-friendly interface.

## Features

### 🔐 Authentication
- **Email/Password Sign Up & Login**: Secure user registration and authentication
- **Google OAuth**: One-click sign-in with Google accounts
- **Persistent Sessions**: Users stay logged in across browser sessions
- **Profile Management**: User profile pictures and account information

### 📅 Event Management
- **Create Events**: Comprehensive event creation form with image upload
- **Browse Events**: Discover upcoming events with search and filtering
- **Real-time Data**: Events stored in Firebase Firestore for real-time updates
- **Image Upload**: Cloudinary integration for event image hosting

### 🎨 User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Clean, professional design with consistent styling
- **Interactive Elements**: Hover effects, animations, and smooth transitions
- **Accessibility**: Proper semantic HTML and keyboard navigation

### 🔍 Search & Discovery
- **Search Functionality**: Find events by name, location, or description
- **Category Filtering**: Filter events by category (Music, Art, Sports, etc.)
- **Real-time Results**: Instant search results as you type

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Backend**: Firebase (Authentication, Firestore)
- **Image Storage**: Cloudinary
- **Styling**: Custom CSS with CSS Variables
- **Icons**: Font Awesome
- **Fonts**: Inter (Google Fonts)

## Project Structure

```
SHOWSTOP/
├── index.html              # Landing page
├── login.html              # Authentication page
├── events.html             # Events listing page
├── create-event.html       # Event creation page
├── styles/
│   └── main.css           # Main stylesheet
├── scripts/
│   ├── auth.js            # Authentication functions
│   ├── events.js          # Event management functions
│   ├── firebase.js        # Firebase configuration
│   └── cloudinary.js      # Image upload functions
└── README.md              # Project documentation
```

## Setup Instructions

### 1. Firebase Configuration

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication with Google and Email/Password providers
3. Create a Firestore database
4. Update the Firebase configuration in `scripts/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.firebasestorage.app",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### 2. Cloudinary Configuration (Optional)

For image upload functionality:

1. Create a Cloudinary account at [Cloudinary](https://cloudinary.com/)
2. Update the configuration in `scripts/cloudinary.js`:

```javascript
const CLOUDINARY_CLOUD_NAME = 'your-cloud-name';
const CLOUDINARY_UPLOAD_PRESET = 'your-upload-preset';
```

### 3. Running the Application

1. Clone or download the project files
2. Open `index.html` in a web browser
3. Or serve the files using a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .
```

## Usage

### For Users
1. **Sign Up/Login**: Create an account or sign in with Google
2. **Browse Events**: View upcoming events on the events page
3. **Search & Filter**: Use the search bar and category filters
4. **Create Events**: Click "Create Event" to add your own events
5. **Upload Images**: Add images to your events using drag & drop

### For Developers
- All authentication is handled through Firebase
- Events are stored in Firestore with real-time updates
- Images are uploaded to Cloudinary for optimal performance
- The design system uses CSS variables for easy customization

## Key Features Implementation

### Authentication Flow
- Users can sign up with email/password or Google
- Authentication state is managed through Firebase
- User data is stored in localStorage for persistence
- Automatic redirect to login for protected pages

### Event Creation
- Comprehensive form with validation
- Image upload with drag & drop support
- Real-time preview of uploaded images
- Automatic redirect after successful creation

### Event Display
- Responsive grid layout for events
- Search functionality with debouncing
- Category filtering system
- Loading states and error handling

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Security Notes

- Firebase handles authentication securely
- User data is stored in Firestore with proper security rules
- Images are uploaded to Cloudinary with secure URLs

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please open an issue in the repository or contact the development team.

---

**ShowStop** - Your gateway to unforgettable experiences 