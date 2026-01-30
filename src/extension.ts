import * as vscode from 'vscode';
import * as https from 'https';

let statusBarItem: vscode.StatusBarItem;
let refreshTimer: NodeJS.Timeout | undefined;
let isEnabled = true;

interface FlibMessage {
  text: string;
  category: string;
  tone: string;
}

export function activate(context: vscode.ExtensionContext) {
  // Create status bar item
  statusBarItem = vscode.window.createStatusBarItem(
    vscode.StatusBarAlignment.Left,
    -100 // Low priority, appears on the right side of left items
  );
  statusBarItem.command = 'flibbertigibbeting.refresh';
  statusBarItem.tooltip = 'Click for a new message • flibbertigibbeting.dev';
  context.subscriptions.push(statusBarItem);

  // Register commands
  context.subscriptions.push(
    vscode.commands.registerCommand('flibbertigibbeting.refresh', () => {
      fetchAndDisplayMessage();
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('flibbertigibbeting.toggle', () => {
      isEnabled = !isEnabled;
      if (isEnabled) {
        statusBarItem.show();
        fetchAndDisplayMessage();
        startRefreshTimer();
        vscode.window.showInformationMessage('Flibbertigibbeting enabled!');
      } else {
        statusBarItem.hide();
        stopRefreshTimer();
        vscode.window.showInformationMessage('Flibbertigibbeting disabled.');
      }
    })
  );

  // Listen for configuration changes
  context.subscriptions.push(
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration('flibbertigibbeting')) {
        updateFromConfig();
      }
    })
  );

  // Initialize
  updateFromConfig();
  
  if (isEnabled) {
    fetchAndDisplayMessage();
    startRefreshTimer();
  }
}

function updateFromConfig() {
  const config = vscode.workspace.getConfiguration('flibbertigibbeting');
  isEnabled = config.get('enabled', true);
  
  if (isEnabled) {
    statusBarItem.show();
    startRefreshTimer();
  } else {
    statusBarItem.hide();
    stopRefreshTimer();
  }
}

function startRefreshTimer() {
  stopRefreshTimer();
  
  const config = vscode.workspace.getConfiguration('flibbertigibbeting');
  const interval = config.get('refreshInterval', 30000);
  
  refreshTimer = setInterval(() => {
    if (isEnabled) {
      fetchAndDisplayMessage();
    }
  }, interval);
}

function stopRefreshTimer() {
  if (refreshTimer) {
    clearInterval(refreshTimer);
    refreshTimer = undefined;
  }
}

async function fetchAndDisplayMessage() {
  const config = vscode.workspace.getConfiguration('flibbertigibbeting');
  const category = config.get('category', 'agentic');
  
  try {
    const message = await fetchMessage(category);
    if (message && isEnabled) {
      // Remove trailing "..." for cleaner status bar display, add sparkle
      let displayText = message.text;
      if (displayText.endsWith('...')) {
        displayText = displayText.slice(0, -3);
      }
      statusBarItem.text = `$(sparkle) ${displayText}`;
    }
  } catch (error) {
    // Silently fail - don't bother the user with API errors
    console.error('Flibbertigibbeting fetch error:', error);
  }
}

function fetchMessage(category: string): Promise<FlibMessage | null> {
  return new Promise((resolve, reject) => {
    const url = `https://flibbertigibbeting.dev/api/message?category=${encodeURIComponent(category)}`;
    
    https.get(url, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve({
            text: json.text || json.message,
            category: json.category,
            tone: json.tone
          });
        } catch {
          resolve(null);
        }
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

export function deactivate() {
  stopRefreshTimer();
}
