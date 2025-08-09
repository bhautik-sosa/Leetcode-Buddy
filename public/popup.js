class LeetCodeHintPopup {
    constructor() {
        this.currentProblem = null;
        this.backendUrl = 'http://localhost:5000';
        this.initializeElements();
        this.attachEventListeners();
        this.checkCurrentPage();
    }

    initializeElements() {
        this.elements = {
            status: document.getElementById('status'),
            statusText: document.getElementById('status-text'),
            problemInfo: document.getElementById('problem-info'),
            problemName: document.getElementById('problem-name'),
            difficultyBadge: document.getElementById('difficulty-badge'),
            getHintBtn: document.getElementById('get-hint-btn'),
            loading: document.getElementById('loading'),
            hintContainer: document.getElementById('hint-container'),
            hintText: document.getElementById('hint-text'),
            newHintBtn: document.getElementById('new-hint-btn'),
            errorContainer: document.getElementById('error-container'),
            errorText: document.getElementById('error-text'),
            retryBtn: document.getElementById('retry-btn')
        };
    }

    attachEventListeners() {
        this.elements.getHintBtn.addEventListener('click', () => this.getHint());
        this.elements.newHintBtn.addEventListener('click', () => this.getHint());
        this.elements.retryBtn.addEventListener('click', () => this.getHint());
    }

    async checkCurrentPage() {
        try {
            this.updateStatus('Checking current page...', 'loading');
            
            const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
            
            if (!tab.url || !tab.url.includes('leetcode.com/problems/')) {
                this.updateStatus('Please visit a LeetCode problem page', 'error');
                this.elements.getHintBtn.disabled = true;
                return;
            }

            // Get problem information from content script
            const response = await chrome.tabs.sendMessage(tab.id, { action: 'getProblemInfo' });
            
            if (response && response.success) {
                this.currentProblem = response.data;
                this.displayProblemInfo();
                this.updateStatus('Ready to generate hints!', 'success');
                this.elements.getHintBtn.disabled = false;
            } else {
                this.updateStatus('Could not detect problem information', 'error');
                this.elements.getHintBtn.disabled = true;
            }
        } catch (error) {
            console.error('Error checking page:', error);
            this.updateStatus('Error: Please refresh the LeetCode page', 'error');
            this.elements.getHintBtn.disabled = true;
        }
    }

    displayProblemInfo() {
        if (!this.currentProblem) return;

        this.elements.problemName.textContent = this.currentProblem.title;
        this.elements.difficultyBadge.textContent = this.currentProblem.difficulty;
        this.elements.difficultyBadge.className = `difficulty-badge ${this.currentProblem.difficulty.toLowerCase()}`;
        this.elements.problemInfo.style.display = 'block';
    }

    updateStatus(message, type = 'loading') {
        this.elements.statusText.textContent = message;
        this.elements.status.className = `status ${type}`;
        
        const indicator = this.elements.status.querySelector('.status-indicator');
        const pulse = this.elements.status.querySelector('.pulse');
        
        if (type === 'error') {
            indicator.style.background = 'hsl(0, 84%, 60%)';
            pulse.style.background = 'hsl(0, 84%, 60%)';
        } else if (type === 'success') {
            indicator.style.background = 'hsl(120, 60%, 45%)';
            pulse.style.background = 'hsl(120, 60%, 45%)';
        } else {
            indicator.style.background = 'hsl(45, 100%, 55%)';
            pulse.style.background = 'hsl(45, 100%, 55%)';
        }
    }

    hideAllContainers() {
        this.elements.hintContainer.style.display = 'none';
        this.elements.errorContainer.style.display = 'none';
        this.elements.loading.style.display = 'none';
    }

    async getHint() {
        if (!this.currentProblem) {
            this.showError('No problem detected. Please refresh the page.');
            return;
        }

        try {
            this.hideAllContainers();
            this.elements.loading.style.display = 'flex';
            this.elements.getHintBtn.disabled = true;

            const response = await fetch(`${this.backendUrl}/api/hint`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    problemTitle: this.currentProblem.title,
                    difficulty: this.currentProblem.difficulty
                })
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();
            
            if (data.success && data.hint) {
                this.displayHint(data.hint);
            } else {
                throw new Error(data.error || 'Failed to generate hint');
            }

        } catch (error) {
            console.error('Error getting hint:', error);
            
            let errorMessage = 'Failed to get hint. ';
            if (error.message.includes('fetch')) {
                errorMessage += 'Make sure your backend is running on localhost:5000.';
            } else {
                errorMessage += error.message;
            }
            
            this.showError(errorMessage);
        } finally {
            this.elements.loading.style.display = 'none';
            this.elements.getHintBtn.disabled = false;
        }
    }

    displayHint(hint) {
        this.hideAllContainers();
        this.elements.hintText.textContent = hint;
        this.elements.hintContainer.style.display = 'block';
    }

    showError(message) {
        this.hideAllContainers();
        this.elements.errorText.textContent = message;
        this.elements.errorContainer.style.display = 'block';
    }
}

// Initialize popup when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new LeetCodeHintPopup();
});