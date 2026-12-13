
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: #0a0a0a;
  color: #e0e0e0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  min-height: 100vh;
  background-image: 
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
}

.container {
  max-width: 480px;
  margin: 0 auto;
  padding: 40px 20px;
  text-align: center;
}

.logo {
  font-size: 48px;
  margin-bottom: 10px;
}

h1 {
  font-size: 42px;
  font-weight: 700;
  letter-spacing: 4px;
  margin-bottom: 4px;
}

.subtitle {
  color: #888;
  margin-bottom: 30px;
  font-size: 14px;
}

.card {
  background: #141414;
  border: 1px solid #222;
  border-radius: 16px;
  padding: 24px;
  text-align: left;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  font-weight: 600;
}

.badge {
  background: #222;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  color: #aaa;
}

.empty {
  text-align: center;
  color: #555;
  padding: 30px 0;
  font-size: 14px;
}

.account-list {
  margin-bottom: 20px;
}

.account-item {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 10px;
  padding: 12px;
  margin-bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.account-item .info {
  flex: 1;
  min-width: 0;
}

.account-item .url {
  font-size: 12px;
  color: #666;
  word-break: break-all;
  margin-top: 2px;
}

.account-item .key {
  font-size: 11px;
  color: #888;
  margin-top: 2px;
}

.actions {
  display: flex;
  gap: 6px;
  flex-shrink: 0;
}

.actions button {
  padding: 6px 10px;
  font-size: 12px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  background: #2a2a2a;
  color: #fff;
}

.actions .danger {
  background: #3a1a1a;
  color: #ff6b6b;
}

button.primary,
button.secondary {
  width: 100%;
  padding: 14px;
  border-radius: 10px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 12px;
  font-size: 14px;
}

button.primary {
  background: #2a2a2a;
  color: #fff;
}

button.secondary {
  background: transparent;
  border: 1px solid #333;
  color: #ccc;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

input,
textarea {
  background: #1a1a1a;
  border: 1px solid #333;
  border-radius: 8px;
  padding: 12px;
  color: #fff;
  font-size: 14px;
  width: 100%;
  font-family: inherit;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: #555;
}

.divider {
  text-align: center;
  color: #444;
  margin: 16px 0;
  font-size: 12px;
}

.hint {
  font-size: 11px;
  color: #555;
  text-align: center;
  margin-top: 8px;
}

.status {
  margin-top: 16px;
  padding: 10px;
  background: #1a2a1a;
  border-radius: 8px;
  font-size: 13px;
  color: #8f8;
}

.connected {
  margin-top: 12px;
  padding: 10px;
  background: #1a1a2a;
  border-radius: 8px;
  font-size: 13px;
}

footer {
  margin-top: 30px;
  font-size: 12px;
  color: #444;
}
