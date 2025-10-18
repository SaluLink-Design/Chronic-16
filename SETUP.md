# Quick Setup Guide

Follow these steps to get the SaluLink Chronic Treatment App running:

## Step 1: Install Frontend Dependencies

```bash
npm install
```

This will install all React/Next.js dependencies including:

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Axios
- and more...

## Step 2: Setup Python Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # On macOS/Linux
# OR
venv\Scripts\activate  # On Windows

# Install Python dependencies
pip install -r requirements.txt

# Return to root directory
cd ..
```

## Step 3: Run the Application

### Option A: Run Both Servers Separately

**Terminal 1 - Frontend:**

```bash
npm run dev
```

**Terminal 2 - Backend:**

```bash
cd backend
source venv/bin/activate  # Activate venv if not already active
uvicorn main:app --reload --port 8000
```

### Option B: Use Package Scripts

```bash
# Run backend (in one terminal)
npm run backend

# Run frontend (in another terminal)
npm run dev
```

## Step 4: Access the Application

- **Frontend**: <http://localhost:3000>
- **Backend API**: <http://localhost:8000>
- **API Docs**: <http://localhost:8000/docs>

## Troubleshooting

### Port Already in Use

If port 3000 or 8000 is already in use:

```bash
# Frontend - use different port
PORT=3001 npm run dev

# Backend - use different port
uvicorn main:app --reload --port 8001
```

### Module Not Found Errors

Make sure you're in the correct directory and have activated the virtual environment:

```bash
pwd  # Should show the project root
source backend/venv/bin/activate
```

### Python Version Issues

This project requires Python 3.9 or higher:

```bash
python3 --version  # Check your version
```

### Node Version Issues

This project requires Node.js 18 or higher:

```bash
node --version  # Check your version
```

## Quick Test

Once both servers are running:

1. Open <http://localhost:3000> in your browser
2. You'll see the SaluLink splash screen
3. After 3 seconds, you'll be redirected to the dashboard
4. Click "New Case" to start a patient assessment
5. Enter sample text: "Patient with acute on chronic diastolic heart failure"
6. Click "Analyse Note" to test the ClinicalBERT integration

## Next Steps

- Review the main README.md for detailed documentation
- Explore the Figma design for UI reference
- Test different chronic conditions
- Try the complete workflow from assessment to PDF export

## Support

If you encounter any issues:

1. Check that both servers are running
2. Check browser console for errors (F12)
3. Check terminal output for server errors
4. Verify all dependencies are installed correctly

For production deployment, see the Deployment section in README.md
