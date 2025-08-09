class LeetCodeBackground {
    constructor() {
        this.setupInstallListener();
        this.setupTabUpdateListener();
    }

    setupInstallListener() {
        chrome.runtime.onInstalled.addListener((details) => {
            console.log('LeetCode AI Hint Extension installed');
            
            if (details.reason === 'install') {
                this.setDefaultSettings();
            }
        });
    }

    setupTabUpdateListener() {
        chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
            if (changeInfo.status === 'complete' && tab.url) {
                this.updateIcon(tab.url, tabId);
            }
        });
    }

    updateIcon(url, tabId) {
        const isLeetCodeProblem = url.includes('leetcode.com/problems/');
        
        if (isLeetCodeProblem) {
            chrome.action.setIcon({
                tabId: tabId,
                path: {
                    "16": "icon.png",
                    "32": "icon.png",
                    "48": "icon.png",
                    "128": "icon.png"
                }
            });
            chrome.action.setTitle({
                tabId: tabId,
                title: "Get AI hint for this LeetCode problem"
            });
        } else {
            chrome.action.setTitle({
                tabId: tabId,
                title: "LeetCode AI Hint - Visit a LeetCode problem page"
            });
        }
    }

    setDefaultSettings() {
        chrome.storage.sync.set({
            hintsGenerated: 0,
            lastUsed: Date.now(),
            backendUrl: 'http://localhost:5000'
        });
    }
}

new LeetCodeBackground();