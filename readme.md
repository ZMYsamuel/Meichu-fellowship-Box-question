# Escape Room Quiz Challenge

A web-based quiz application designed for escape room activities. Players can answer questions from different boxes to reveal hints.

## Features

- Four boxes with unique question sets
- Random questions for each attempt
- Explanations for each answer
- 5-minute cooldown for failed attempts
- Persistent cooldown timers (survives page refresh)
- Responsive design for mobile and desktop

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository or download the source code
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm start
```

5. Open [http://localhost:3000](http://localhost:3000) to view the app in your browser

### Building for Production

1. Create a production build:

```bash
npm run build
```

2. The build files will be in the `build` directory

## Deployment on Firebase

### Prerequisites

- Firebase account
- Firebase CLI installed (`npm install -g firebase-tools`)

### Steps

1. Log in to Firebase:

```bash
firebase login
```

2. Initialize Firebase in the project (if not already done):

```bash
firebase init
```

Select "Hosting" when prompted about which features to set up.

3. Select your Firebase project
4. Specify `build` as the public directory
5. Configure as a single-page app: `Yes`
6. Deploy the application:

```bash
npm run build
firebase deploy
```

7. After deployment, Firebase will provide a URL where your app is hosted

## Customization

### Modifying Questions

Questions are stored in `src/data/questions.js`. You can modify the questions, answers, and explanations by editing this file.

### Changing the Hints

Hints are stored in `src/data/hints.js`. You can update the hints and their reversed versions by editing this file.

### Adjusting Game Parameters

You can modify game parameters in `src/App.js`, such as:

- Number of questions per quiz (currently 5)
- Required score to pass (currently 3)
- Cooldown duration (currently 5 minutes)
