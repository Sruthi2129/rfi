// Sample data for monthly analytics
const monthlyData = {
    '2024-11': { questions: 142, files: 18 },
    '2024-10': { questions: 156, files: 21 },
    '2024-09': { questions: 134, files: 15 },
    '2024-08': { questions: 128, files: 14 },
    '2024-07': { questions: 145, files: 19 },
    '2024-06': { questions: 122, files: 13 },
    '2024-05': { questions: 98, files: 11 },
    '2024-04': { questions: 87, files: 9 },
    '2024-03': { questions: 76, files: 8 },
    '2024-02': { questions: 89, files: 12 },
    '2024-01': { questions: 70, files: 6 }
};

// Toggle sidebar visibility
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('collapsed');
}

// Start a new chat
function newChat() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.innerHTML = '<div class="chat-empty" id="emptyState"><h2>RFI Responder</h2></div>';
}

// Update monthly statistics based on selected month
function updateMonthlyStats() {
    const selector = document.getElementById('monthSelector');
    const selectedValue = selector.value;
    const selectedText = selector.options[selector.selectedIndex].text;
    const data = monthlyData[selectedValue];

    document.getElementById('monthlyQuestions').textContent = data.questions;
    document.getElementById('monthlyFiles').textContent = data.files;
    document.getElementById('selectedMonth').textContent = selectedText;
    document.getElementById('selectedMonth2').textContent = selectedText;
}

// Auto-resize textarea as user types
function autoResize(textarea) {
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';

    const sendBtn = document.getElementById('sendBtn');
    sendBtn.disabled = textarea.value.trim() === '';
}

// Send a message
function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();

    if (message === '') return;

    const emptyState = document.getElementById('emptyState');
    if (emptyState) {
        emptyState.remove();
    }

    addMessage(message, 'user');
    input.value = '';
    input.style.height = 'auto';
    document.getElementById('sendBtn').disabled = true;

    // Simulate bot response
    setTimeout(() => {
        const responses = [
            "I understand your question. Let me search through the RFI database...",
            "Based on the uploaded documents, here's what I found...",
            "I've processed your request. Here are the relevant details...",
            "Great question! According to the RFI documentation..."
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        addMessage(randomResponse, 'bot');

        // Update question counter
        const totalQuestions = document.getElementById('totalQuestions');
        totalQuestions.textContent = parseInt(totalQuestions.textContent.replace(/,/g, '')) + 1;

        // Update monthly counter
        const monthlyQuestions = document.getElementById('monthlyQuestions');
        monthlyQuestions.textContent = parseInt(monthlyQuestions.textContent) + 1;
    }, 1000);
}

// Add a message to the chat
function addMessage(text, type) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = type === 'bot' ? '🤖' : '👤';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = text;

    const timestamp = document.createElement('div');
    timestamp.className = 'timestamp';
    timestamp.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    content.appendChild(timestamp);

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Handle Enter key press in textarea
function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}


// Initialize on page load
updateMonthlyStats();