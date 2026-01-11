# LeetCode-Buddy, AI Hint Extension 📚

## Overview

The **LeetCode AI Hint Extension** is a sophisticated browser extension designed to enhance the LeetCode problem-solving experience by providing intelligent, AI-generated hints. Leveraging the power of Google's Gemini AI model, this extension offers contextual assistance without revealing complete solutions, promoting learning and problem-solving skills.

## Architecture 🏗️

```
┌─────────────────┐
│     User        │
│  (LeetCode      │
│   Problem Page) │
└────────┬────────┘
         │
         v
┌─────────────────────────────────────┐
│   Browser Extension (Chrome)        │
│  ┌────────────────────────────┐     │
│  │    Popup Interface         │     │
│  │  ┌──────────────────────┐  │     │
│  │  │  Problem Info        │  │     │
│  │  │  Hint Display        │  │     │
│  │  └──────────────────────┘  │     │
│  │  ┌──────────────────────┐  │     │
│  │  │  Content Script      │  │     │
│  │  │  (Data Extraction)   │  │     │
│  │  └──────────────────────┘  │     │
│  │  ┌──────────────────────┐  │     │
│  │  │  Background Worker   │  │     │
│  │  │  (Lifecycle Mgmt)    │  │     │
│  │  └──────────────────────┘  │     │
│  └────────────────────────────┘     │
└─────────────────────────────────────┘
         │
         v
┌─────────────────────────────────────┐
│     Backend Server (Node.js)        │
│  ┌────────────────────────────┐     │
│  │    Express API             │     │
│  │  ┌──────────────────────┐  │     │
│  │  │  /api/hint Endpoint   │  │     │
│  │  │  (Hint Generation)    │  │     │
│  │  └──────────────────────┘  │     │
│  │  ┌──────────────────────┐  │     │
│  │  │  AI Integration      │  │     │
│  │  │  (Google Gemini)     │  │     │
│  │  └──────────────────────┘  │     │
│  └────────────────────────────┘     │
└─────────────────────────────────────┘
```

## Features ✨

- **Intelligent Hint Generation**: Utilizes advanced AI to provide helpful hints tailored to specific LeetCode problems
- **Seamless Integration**: Works directly within the LeetCode website without disrupting the user experience
- **Dynamic Problem Detection**: Automatically detects and extracts problem information from LeetCode pages
- **User-Friendly Interface**: Clean, intuitive popup interface with real-time status updates
- **Difficulty-Aware Hints**: Generates hints appropriate to the problem's difficulty level (Easy, Medium, Hard)
- **Error Handling**: Robust error handling with retry mechanisms and informative error messages
- **Privacy-Focused**: Processes data locally and securely through a personal backend server

## Technologies Used 🛠️

### Frontend (Extension)
- **HTML5/CSS3**: For popup interface and styling
- **Vanilla JavaScript**: Core extension logic and DOM manipulation
- **Chrome Extension APIs**: For browser integration and communication

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework for API development
- **Google Generative AI SDK**: For AI-powered hint generation
- **CORS**: Cross-origin resource sharing middleware
- **Dotenv**: Environment variable management

## Installation 🚀

### Prerequisites
- **Node.js** (v14 or higher)
- **Google Chrome** browser
- **Google Gemini API Key** (obtain from [Google AI Studio](https://makersuite.google.com/app/apikey))

### Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/LeetCode-Helper.git
   cd LeetCode-Helper
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Environment Configuration**
   - Create a `.env` file in the `backend` directory
   - Add your Gemini API key:
     ```
     GEMINI_API_KEY=your_api_key_here
     ```

4. **Extension Installation**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" in the top right
   - Click "Load unpacked" and select the `public` folder
   - The extension should now appear in your extensions list

5. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The server will start on `http://localhost:5000`

## Usage 📖

1. **Navigate to LeetCode**: Visit any problem page on [LeetCode.com](https://leetcode.com)

2. **Activate Extension**: Click the extension icon in your browser toolbar

3. **View Problem Info**: The popup will display the detected problem title and difficulty

4. **Generate Hint**: Click the "Get AI Hint" button to receive an AI-generated hint

5. **Iterate**: Use the "Get New Hint" button for additional suggestions if needed

## API Reference 🔌

### POST /api/hint

Generates an AI hint for a given LeetCode problem.

**Request Body:**
```json
{
  "problemTitle": "Two Sum",
  "difficulty": "Easy"
}
```

**Response:**
```json
{
  "hint": "Consider using a hash map to store indices of numbers you've seen...",
  "success": true
}
```

**Error Response:**
```json
{
  "error": "Error message",
  "success": false
}
```

## How It Works 🔍

1. **Problem Detection**: The content script scans the LeetCode page for problem title and difficulty using multiple CSS selectors for robustness

2. **Data Extraction**: Problem information is securely extracted and sent to the popup interface

3. **Hint Request**: User initiates hint generation, sending problem data to the local backend server

4. **AI Processing**: The backend constructs a prompt for Google Gemini, requesting a helpful hint without revealing the solution

5. **Response Delivery**: The generated hint is returned to the extension popup for display

## Security & Privacy 🔒

- **Local Processing**: All AI requests are processed through your local server
- **No Data Storage**: Problem data is not stored permanently
- **API Key Security**: Your Gemini API key remains on your local machine
- **Minimal Permissions**: Extension requests only necessary browser permissions


### Debug Mode
Enable Chrome DevTools for the extension popup and background page to view console logs and debug issues.



## Acknowledgments 🙏

- **Google Gemini AI**: For providing powerful AI capabilities
- **LeetCode**: For creating an excellent platform for algorithmic practice
- **Open Source Community**: For inspiration and tools that made this project possible

## Future Enhancements 🚀

- [ ] Support for additional AI providers (OpenAI, Anthropic)
- [ ] Hint customization options (hint length, style)
- [ ] Integration with LeetCode's code editor
- [ ] Hint history and favorites
- [ ] Multi-language support for hints
- [ ] Performance analytics and statistics

---
