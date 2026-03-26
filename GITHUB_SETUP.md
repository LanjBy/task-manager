# GitHub Authentication Setup

## Issue: Password Authentication No Longer Supported

GitHub has deprecated password authentication for Git operations. You need to use a Personal Access Token (PAT) instead.

## Solution Options:

### Option 1: Create Personal Access Token (Recommended)

1. **Create Personal Access Token:**
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Give it a name (e.g., "Task Manager Development")
   - Select expiration period
   - Check these permissions:
     - ✅ `repo` (Full control of private repositories)
     - ✅ `workflow` (Update GitHub Action workflows)
   - Click "Generate token"
   - **Important:** Copy the token immediately (you won't see it again!)

2. **Use the Token as Password:**
   ```
   Username: LanjBy
   Password: YOUR_PERSONAL_ACCESS_TOKEN
   ```

### Option 2: Use SSH Keys (More Secure)

1. **Generate SSH Key:**
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. **Add SSH Key to GitHub:**
   - Copy the public key: `cat ~/.ssh/id_ed25519.pub`
   - Go to: https://github.com/settings/keys
   - Click "New SSH key"
   - Paste the public key

3. **Change Remote URL to SSH:**
   ```bash
   git remote set-url origin git@github.com:LanjBy/task-manager.git
   ```

### Option 3: Use GitHub CLI

1. **Install GitHub CLI:**
   ```bash
   winget install GitHub.cli
   ```

2. **Authenticate:**
   ```bash
   gh auth login
   ```

3. **Push:**
   ```bash
   git push -u origin main
   ```

## Quick Fix for Current Situation:

1. **Create Personal Access Token** at: https://github.com/settings/tokens
2. **Use the token instead of password** when prompted

## After Authentication:

```bash
git push -u origin main
```

Your code will be uploaded to: https://github.com/LanjBy/task-manager

## Security Note:

- Treat your Personal Access Token like a password
- Don't share it or commit it to repositories
- Use different tokens for different applications
- Rotate tokens regularly
