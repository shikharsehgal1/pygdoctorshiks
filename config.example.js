// D-ID Agent Configuration Example
// Copy this file to config.js and fill in your actual values

export const config = {
    // Your D-ID Agent ID (starts with 'agt_')
    agentId: 'agt_your_agent_id_here',
    
    // Your D-ID Client Key
    clientKey: 'your_client_key_here',
    
    // Stream options
    streamOptions: {
        compatibilityMode: 'auto', // 'auto', 'on' (VP8), 'off' (H264)
        streamWarmup: true,        // Show warmup video when connecting
        sessionTimeout: 300,       // Session timeout in seconds (max 300)
        outputResolution: 720      // Output resolution (150-1080, Talk presenters only)
    },
    
    // UI settings
    ui: {
        showAgentInfo: true,       // Show agent information panel
        autoConnect: false,        // Automatically connect on page load
        enableQuickActions: true   // Show quick action buttons
    }
};
