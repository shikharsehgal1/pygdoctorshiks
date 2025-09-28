// Simple app for Dr. Shikhar Sehgal Chat
document.addEventListener('DOMContentLoaded', () => {
    console.log('Dr. Shikhar Sehgal Chat App loaded');
    
    // Update agent status
    const agentStatus = document.getElementById('agentStatus');
    
    // Monitor agent loading
    const checkAgentStatus = () => {
        const agentContainer = document.getElementById('agent-container');
        const agentElement = agentContainer.querySelector('iframe, video, canvas');
        
        if (agentElement) {
            agentStatus.textContent = 'Ready for Consultation';
            agentStatus.style.color = '#44ff44';
            console.log('Dr. Shikhar Sehgal loaded successfully');
        } else {
            agentStatus.textContent = 'Loading Dr. Sehgal...';
            agentStatus.style.color = '#ffaa44';
            setTimeout(checkAgentStatus, 1000);
        }
    };
    
    // Start checking agent status
    setTimeout(checkAgentStatus, 2000);
    
    // Add some interactive feedback
    const agentContainer = document.getElementById('agent-container');
    
    agentContainer.addEventListener('click', () => {
        console.log('Dr. Sehgal consultation started');
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            console.log('Escape pressed - Dr. Sehgal consultation');
        }
    });
    
    console.log('Dr. Shikhar Sehgal Chat App initialized successfully');
});
