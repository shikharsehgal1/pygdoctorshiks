// Import D-ID SDK
import * as sdk from '@d-id/client-sdk';

// Global variables
let agentManager = null;
let srcObject = null;
let isConnected = false;
let currentChatId = null;

// DOM elements
const videoElement = document.getElementById('agentVideo');
const connectionStatus = document.getElementById('connectionStatus');
const statusDot = connectionStatus.querySelector('.status-dot');
const statusText = connectionStatus.querySelector('.status-text');
const connectBtn = document.getElementById('connectBtn');
const disconnectBtn = document.getElementById('disconnectBtn');
const reconnectBtn = document.getElementById('reconnectBtn');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const chatMessages = document.getElementById('chatMessages');
const agentInfo = document.getElementById('agentInfo');
const agentDetails = document.getElementById('agentDetails');
const configModal = document.getElementById('configModal');
const configForm = document.getElementById('configForm');

// Configuration
let config = {
    agentId: 'v2_agt_LWUbnHEw', // Your specific agent ID
    clientKey: ''
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadConfig();
    setupEventListeners();
    showConfigModal();
});

// Load configuration from localStorage
function loadConfig() {
    const savedConfig = localStorage.getItem('d-id-config');
    if (savedConfig) {
        config = JSON.parse(savedConfig);
    }
}

// Save configuration to localStorage
function saveConfig() {
    localStorage.setItem('d-id-config', JSON.stringify(config));
}

// Setup event listeners
function setupEventListeners() {
    connectBtn.addEventListener('click', connectToAgent);
    disconnectBtn.addEventListener('click', disconnectFromAgent);
    reconnectBtn.addEventListener('click', reconnectToAgent);
    sendBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    configForm.addEventListener('submit', handleConfigSubmit);
}

// Show configuration modal
function showConfigModal() {
    if (!config.agentId || !config.clientKey) {
        configModal.style.display = 'block';
    }
}

// Handle configuration form submission
function handleConfigSubmit(e) {
    e.preventDefault();
    config.agentId = document.getElementById('agentId').value.trim();
    config.clientKey = document.getElementById('clientKey').value.trim();
    
    if (config.agentId && config.clientKey) {
        saveConfig();
        configModal.style.display = 'none';
        addMessage('Configuration saved successfully!', 'system');
    } else {
        alert('Please fill in both Agent ID and Client Key');
    }
}

// Connect to agent
async function connectToAgent() {
    if (!config.agentId || !config.clientKey) {
        showConfigModal();
        return;
    }

    try {
        connectBtn.disabled = true;
        connectBtn.innerHTML = '<span class="loading"></span> Connecting...';
        
        // Define callbacks
        const callbacks = {
            onSrcObjectReady: (value) => {
                videoElement.srcObject = value;
                srcObject = value;
                return srcObject;
            },
            
            onVideoStateChange: (state) => {
                console.log('Video state changed:', state);
                if (state === 'STOP') {
                    videoElement.srcObject = undefined;
                    if (agentManager && agentManager.agent && agentManager.agent.presenter) {
                        videoElement.src = agentManager.agent.presenter.idle_video;
                    }
                } else {
                    videoElement.src = '';
                    videoElement.srcObject = srcObject;
                    updateConnectionStatus('Online');
                }
            },
            
            onConnectionStateChange: (state) => {
                console.log('Connection state changed:', state);
                updateConnectionStatus(state);
                
                if (state === 'connected') {
                    isConnected = true;
                    connectBtn.disabled = true;
                    disconnectBtn.disabled = false;
                    reconnectBtn.disabled = false;
                    messageInput.disabled = false;
                    sendBtn.disabled = false;
                    addMessage('Connected to agent successfully!', 'system');
                    displayAgentInfo();
                } else if (state === 'disconnected' || state === 'closed') {
                    isConnected = false;
                    connectBtn.disabled = false;
                    disconnectBtn.disabled = true;
                    reconnectBtn.disabled = true;
                    messageInput.disabled = true;
                    sendBtn.disabled = true;
                    addMessage('Disconnected from agent', 'system');
                }
            },
            
            onNewMessage: (messages, type) => {
                console.log('New message:', messages, type);
                if (type === 'answer') {
                    const lastMessage = messages[messages.length - 1];
                    if (lastMessage && lastMessage.role === 'assistant') {
                        addMessage(lastMessage.content, 'assistant', lastMessage.created_at);
                    }
                }
            },
            
            onError: (error, errorData) => {
                console.error('D-ID SDK Error:', error, errorData);
                addMessage(`Error: ${error}`, 'system');
                connectBtn.disabled = false;
                connectBtn.innerHTML = 'Connect to Agent';
            }
        };

        // Stream options
        const streamOptions = {
            compatibilityMode: 'auto',
            streamWarmup: true
        };

        // Create agent manager
        agentManager = await sdk.createAgentManager(config.agentId, {
            auth: { type: 'key', clientKey: config.clientKey },
            callbacks,
            streamOptions
        });

        // Connect to agent
        await agentManager.connect();
        
    } catch (error) {
        console.error('Connection error:', error);
        addMessage(`Connection failed: ${error.message}`, 'system');
        connectBtn.disabled = false;
        connectBtn.innerHTML = 'Connect to Agent';
    }
}

// Disconnect from agent
async function disconnectFromAgent() {
    try {
        if (agentManager) {
            await agentManager.disconnect();
        }
        isConnected = false;
        connectBtn.disabled = false;
        disconnectBtn.disabled = true;
        reconnectBtn.disabled = true;
        messageInput.disabled = true;
        sendBtn.disabled = true;
        connectBtn.innerHTML = 'Connect to Agent';
        addMessage('Disconnected from agent', 'system');
    } catch (error) {
        console.error('Disconnect error:', error);
        addMessage(`Disconnect error: ${error.message}`, 'system');
    }
}

// Reconnect to agent
async function reconnectToAgent() {
    try {
        if (agentManager) {
            await agentManager.reconnect();
        }
    } catch (error) {
        console.error('Reconnect error:', error);
        addMessage(`Reconnect error: ${error.message}`, 'system');
    }
}

// Send message to agent
async function sendMessage() {
    const message = messageInput.value.trim();
    if (!message || !isConnected || !agentManager) return;

    try {
        // Add user message to chat
        addMessage(message, 'user');
        messageInput.value = '';
        sendBtn.disabled = true;
        sendBtn.innerHTML = '<span class="loading"></span> Sending...';

        // Send message to agent
        await agentManager.chat(message);
        
    } catch (error) {
        console.error('Send message error:', error);
        addMessage(`Error sending message: ${error.message}`, 'system');
    } finally {
        sendBtn.disabled = false;
        sendBtn.innerHTML = 'Send';
    }
}

// Send quick message (for quick action buttons)
function sendQuickMessage(message) {
    if (isConnected && agentManager) {
        messageInput.value = message;
        sendMessage();
    }
}

// Add message to chat
function addMessage(content, role, timestamp = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = content;
    
    messageDiv.appendChild(contentDiv);
    
    if (timestamp) {
        const timeDiv = document.createElement('div');
        timeDiv.className = 'message-time';
        timeDiv.textContent = new Date(timestamp).toLocaleTimeString();
        messageDiv.appendChild(timeDiv);
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Update connection status
function updateConnectionStatus(state) {
    statusText.textContent = state.charAt(0).toUpperCase() + state.slice(1);
    
    if (state === 'connected') {
        statusDot.classList.add('connected');
    } else {
        statusDot.classList.remove('connected');
    }
}

// Display agent information
function displayAgentInfo() {
    if (agentManager && agentManager.agent) {
        agentInfo.style.display = 'block';
        agentDetails.textContent = JSON.stringify(agentManager.agent, null, 2);
    }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === configModal) {
        configModal.style.display = 'none';
    }
});

// Handle page visibility change
document.addEventListener('visibilitychange', () => {
    if (document.hidden && isConnected) {
        console.log('Page hidden, maintaining connection...');
    } else if (!document.hidden && isConnected) {
        console.log('Page visible, connection active');
    }
});

// Handle beforeunload
window.addEventListener('beforeunload', () => {
    if (isConnected && agentManager) {
        agentManager.disconnect();
    }
});
