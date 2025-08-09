class LeetCodeContentScript {
    constructor() {
        this.setupMessageListener();
    }

    setupMessageListener() {
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            if (request.action === 'getProblemInfo') {
                const problemInfo = this.extractProblemInfo();
                sendResponse(problemInfo);
            }
            return true; // Keep message channel open for async response
        });
    }

    extractProblemInfo() {
        try {
            
            const titleSelectors = [
                '[data-cy="question-title"]',
                '.css-v3d350', // Common title class
                'h1[class*="title"]',
                '.question-title h1',
                '.question-content .question-title',
                'div[data-track-load="description_content"] h1',
                '.elfjS', 
                '.css-14oi08n'
            ];

            const difficultySelectors = [
                '[diff]',
                '.css-10o4wqw', 
                'div[class*="difficulty"]',
                '.difficulty-label',
                '.question-meta .difficulty',
                '.css-dcmtd5', 
                'span[class*="difficulty"]'
            ];

            let title = null;
            let difficulty = null;

            // Try to find title
            for (const selector of titleSelectors) {
                const element = document.querySelector(selector);
                if (element && element.textContent.trim()) {
                    title = element.textContent.trim();
                    
                    title = title.replace(/^\d+\.\s*/, '');
                    break;
                }
            }

       
            for (const selector of difficultySelectors) {
                const element = document.querySelector(selector);
                if (element) {
                    const text = element.textContent.trim().toLowerCase();
                    if (text.includes('easy')) {
                        difficulty = 'Easy';
                        break;
                    } else if (text.includes('medium')) {
                        difficulty = 'Medium';
                        break;
                    } else if (text.includes('hard')) {
                        difficulty = 'Hard';
                        break;
                    }
                }
            }

            if (!title) {
                const urlPath = window.location.pathname;
                const match = urlPath.match(/\/problems\/([^\/]+)/);
                if (match) {
                    title = match[1]
                        .split('-')
                        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                        .join(' ');
                }
            }

            // Default difficulty if not found
            if (!difficulty) {
                difficulty = 'Unknown';
            }

            console.log('Extracted problem info:', { title, difficulty });

            if (title) {
                return {
                    success: true,
                    data: {
                        title: title,
                        difficulty: difficulty,
                        url: window.location.href
                    }
                };
            } else {
                return {
                    success: false,
                    error: 'Could not extract problem title'
                };
            }

        } catch (error) {
            console.error('Error extracting problem info:', error);
            return {
                success: false,
                error: 'Error extracting problem information'
            };
        }
    }

    // Helper method to wait for elements to load
    waitForElement(selector, timeout = 5000) {
        return new Promise((resolve, reject) => {
            const element = document.querySelector(selector);
            if (element) {
                resolve(element);
                return;
            }

            const observer = new MutationObserver((mutations) => {
                const element = document.querySelector(selector);
                if (element) {
                    observer.disconnect();
                    resolve(element);
                }
            });

            observer.observe(document.body, {
                childList: true,
                subtree: true
            });

            setTimeout(() => {
                observer.disconnect();
                reject(new Error(`Element ${selector} not found within ${timeout}ms`));
            }, timeout);
        });
    }
}

new LeetCodeContentScript();