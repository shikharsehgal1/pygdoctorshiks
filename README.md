# D-ID Agent Web App

A modern web application for embedding and interacting with D-ID AI agents using the official D-ID embed script. This app provides a beautiful, responsive interface for real-time video conversations with your AI agents.

## Features

- 🤖 **Real-time Agent Interaction** - Chat with your D-ID agent through video streaming
- 🎥 **Video Streaming** - High-quality video output with WebRTC technology
- 💬 **Chat Interface** - Clean, modern chat UI with message history
- 🔧 **Easy Configuration** - Simple setup with agent credentials
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- ⚡ **Quick Actions** - Pre-defined message buttons for common interactions
- 🔄 **Auto-reconnection** - Maintains connection stability
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations

## Prerequisites

Before you begin, you'll need:

1. **D-ID Account** - Sign up at [D-ID Studio](https://studio.d-id.com/)
2. **Agent Created** - Create an agent in D-ID Studio with:
   - Agent image/avatar
   - Voice selection
   - Knowledge base (optional)
3. **Agent Credentials** - Get your `agent-id` and `client-key` from the D-ID Studio

## Installation

1. **Clone or download this repository**
   ```bash
   git clone <your-repo-url>
   cd avatarpyg
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Your agent is ready!**
   - Agent ID: `v2_agt_LWUbnHEw` ✅
   - Client Key: Pre-configured ✅
   - No additional setup required!

## Usage

1. **Start the development server**
   ```bash
   npm run dev
   ```

2. **Open your browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to the URL

3. **Your agent is ready!**
   - The D-ID agent will automatically load in the video area
   - No connection needed - it's embedded directly
   - Click on the agent to start chatting

4. **Start chatting**
   - Click on the agent video to interact
   - Type messages or use voice input
   - Enjoy real-time conversation with your AI agent!

## Configuration Options

The app supports various configuration options through the D-ID SDK:

### Stream Options
- **compatibilityMode**: Video codec selection ('auto', 'on' for VP8, 'off' for H264)
- **streamWarmup**: Show warmup video when connecting (true/false)
- **sessionTimeout**: Maximum session duration in seconds (max 300)
- **outputResolution**: Video resolution for Talk presenters (150-1080)

### UI Settings
- **showAgentInfo**: Display agent information panel
- **autoConnect**: Automatically connect on page load
- **enableQuickActions**: Show quick action buttons

## API Reference

The app uses the following D-ID SDK methods:

### Agent Manager Methods
- `agentManager.connect()` - Establish connection with agent
- `agentManager.disconnect()` - Close connection
- `agentManager.reconnect()` - Reconnect to existing session
- `agentManager.chat(message)` - Send text message to agent
- `agentManager.speak({type, input})` - Make agent speak text or audio
- `agentManager.rate(messageID, score)` - Rate agent responses

### Callback Functions
- `onSrcObjectReady(value)` - Handle video stream setup
- `onVideoStateChange(state)` - Handle video state changes
- `onConnectionStateChange(state)` - Handle connection state changes
- `onNewMessage(messages, type)` - Handle incoming messages
- `onError(error, errorData)` - Handle errors

## Troubleshooting

### Common Issues

1. **Connection Failed**
   - Verify your agent ID and client key are correct
   - Check that your agent is properly configured in D-ID Studio
   - Ensure your domain is allowed in the agent settings

2. **Video Not Displaying**
   - Check browser console for errors
   - Ensure your browser supports WebRTC
   - Try refreshing the page and reconnecting

3. **Audio Issues**
   - Check browser audio permissions
   - Ensure your device has audio output enabled
   - Try different browsers (Chrome, Firefox, Safari)

4. **Agent Not Responding**
   - Check if the agent has proper knowledge base configured
   - Verify the agent's voice settings
   - Check the browser console for error messages

### Browser Compatibility

- **Chrome** 80+ (Recommended)
- **Firefox** 75+
- **Safari** 13+
- **Edge** 80+

## Development

### Project Structure
```
avatarpyg/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── app.js             # Main JavaScript application
├── package.json       # Dependencies and scripts
├── vite.config.js     # Vite configuration
├── config.example.js  # Configuration example
└── README.md          # This file
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Customization

You can customize the app by modifying:
- **styles.css** - Change colors, fonts, layout
- **app.js** - Modify functionality, add features
- **index.html** - Update UI structure

## Security Notes

- Never commit your actual agent credentials to version control
- Use environment variables for production deployments
- Regularly rotate your client keys
- Set appropriate domain restrictions in D-ID Studio

## Support

For issues related to:
- **D-ID SDK**: Check the [official documentation](https://docs.d-id.com/reference/agents-sdk-overview)
- **This app**: Create an issue in this repository
- **D-ID Service**: Contact [D-ID Support](https://docs.d-id.com/support)

## License

MIT License - feel free to use this code for your own projects!

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
