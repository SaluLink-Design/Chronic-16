# SaluLink Chronic Treatment App

A comprehensive AI-powered chronic disease management application that assists medical specialists in documenting and managing chronic disease cases in compliance with Prescribed Minimum Benefits (PMBs).

## 🌟 Features

### Core Functionality

- **AI-Powered Analysis**: ClinicalBERT NLP model for automatic condition identification from clinical notes
- **Authi 1.0 Logic Engine**: Intelligent mapping of clinical findings to ICD-10 codes, treatment protocols, and medicine lists
- **Multi-Step Workflow**: Guided process from assessment to claim summary
- **Case Management**: Save, view, and manage patient cases
- **PDF Export**: Generate professional claim summaries

### Workflow Steps

1. **Patient Assessment**: Input clinical notes with AI analysis
2. **ICD-10 Code Selection**: Select appropriate diagnostic codes
3. **Treatment Protocol**: Choose diagnostic and ongoing management procedures
4. **Evidence Upload**: Attach supporting documentation
5. **Medicine Selection**: Select medications with plan-based filtering
6. **Claim Summary**: Review and export complete case

## 🏗️ Technology Stack

### Frontend

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Axios** - API communication

### Backend

- **FastAPI** - Python web framework
- **PyTorch** - Deep learning
- **Transformers** - ClinicalBERT integration
- **Uvicorn** - ASGI server

### Supported Conditions

#### Cardiovascular

- Cardiac Failure
- Cardiomyopathy
- Coronary Artery Disease
- Dysrhythmias
- Haemophilia
- Hyperlipidaemia
- Hypertension

#### Endocrine

- Diabetes Insipidus
- Diabetes Mellitus Type 1
- Diabetes Mellitus Type 2

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- pip

### Frontend Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

The app will be available at `http://localhost:3000`

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run FastAPI server
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

### Running Both Simultaneously

In one terminal:

```bash
npm run dev
```

In another terminal:

```bash
npm run backend
```

## 📁 Project Structure

```
SaluLink-Chronic-App/
├── app/                          # Next.js app directory
│   ├── dashboard/               # Main dashboard page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home/splash screen
├── components/                   # React components
│   ├── AssessmentInterface.tsx  # Main assessment UI
│   ├── ICDCodeSelection.tsx     # ICD-10 selection
│   ├── TreatmentSelection.tsx   # Treatment basket
│   ├── EvidenceUpload.tsx       # File upload
│   ├── MedicineSelection.tsx    # Medicine list
│   ├── ClaimSummary.tsx         # Final summary
│   ├── CasesModal.tsx           # Case management
│   ├── Sidebar.tsx              # Navigation
│   └── SplashScreen.tsx         # Loading screen
├── backend/                      # Python backend
│   ├── main.py                  # FastAPI application
│   ├── clinical_bert.py         # ClinicalBERT analyzer
│   ├── authi_engine.py          # Authi 1.0 logic
│   └── requirements.txt         # Python dependencies
├── utils/                        # Utility functions
│   └── dataParser.ts            # CSV data parsing
├── public/                       # Static assets
├── CSV Files/                    # Medical data
│   ├── Cardiovascular CONDITIONS.csv
│   ├── Cardiovascular MEDICINE.csv
│   ├── Cardiovascular TREATMENT.csv
│   ├── Endocrine CONDITIONS.csv
│   ├── Endocrine MEDICINE.csv
│   └── Endocrine TREATMENT.csv
├── package.json                  # Node dependencies
├── tsconfig.json                # TypeScript config
├── tailwind.config.js           # Tailwind config
├── next.config.js               # Next.js config
└── README.md                    # This file
```

## 🎯 Usage

### Starting a New Case

1. **Launch the App**: Navigate to `http://localhost:3000`
2. **Wait for Splash Screen**: The app will automatically redirect to the dashboard
3. **Click "New Case"**: Start a new patient assessment
4. **Enter Patient Notes**: Type or paste clinical observations
5. **Click "Analyse"**: Let ClinicalBERT identify the condition

### Completing the Workflow

1. **Select ICD-10 Codes**: Review and select appropriate diagnostic codes
2. **Choose Treatments**: Select from diagnostic and ongoing management baskets
3. **Upload Evidence**: Attach supporting files (images, PDFs, reports)
4. **Select Medicines**: Choose medications, add motivations if required
5. **Review Summary**: Check all details
6. **Save/Export**: Save the case or export as PDF

### Managing Cases

- Click **"View Cases"** to see all saved cases
- Search cases by condition or ICD-10 code
- Click on a case to view or edit
- Delete cases with the trash icon

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### API Endpoints

- `POST /api/analyze` - Analyze clinical notes
- `POST /api/validate` - Validate complete claim
- `GET /api/health` - Health check

## 🎨 Design

The UI is based on the Figma design specification with:

- Modern, clean interface
- Gradient accents (purple to blue)
- Smooth animations
- Responsive layout
- Accessibility-focused

## 🧪 Testing

### Manual Testing

1. Test with sample clinical notes:
   - "Patient with acute on chronic diastolic heart failure..."
   - "Type 2 diabetes with HbA1c of 8.5%..."
   - "Hypertension with BP 160/95..."

2. Verify each workflow step
3. Test file uploads
4. Test case saving and retrieval
5. Test PDF export

## 📊 Data Structure

### Conditions CSV

- CHRONIC CONDITIONS
- ICD-CODE
- ICD-CODE DESCRIPTION

### Treatment CSV

- CONDITION
- PROCEDURE OR TEST DESCRIPTION
- PROCEDURE OR TEST CODE
- NUMBER OF PROCEDURES OR TESTS WE COVER
- NUMBER OF SPECIALISTS WE COVER EACH YEAR

### Medicine CSV

- CHRONIC DISEASE LIST CONDITION
- CDA FOR CORE, PRIORITY AND SAVER PLANS
- CDA FOR EXECUTIVE AND COMPREHENSIVE PLANS
- MEDICINE CLASS
- ACTIVE INGREDIENT
- MEDICINE NAME AND STRENGTH

## 🚀 Deployment

### Frontend (Vercel)

```bash
npm run build
vercel deploy
```

### Backend (Railway/Heroku)

```bash
# Install Gunicorn
pip install gunicorn

# Create Procfile
echo "web: gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker" > Procfile

# Deploy
git push railway main
```

## 🔐 Security

- CORS configured for development
- Input validation on all endpoints
- Secure file upload handling
- No sensitive data in localStorage (use backend in production)

## 📝 License

Copyright © 2025 SaluLink. All rights reserved.

## 🤝 Contributing

This is a proprietary medical application. Please contact the development team for contribution guidelines.

## 📧 Support

For support, email: <support@salulink.com>

## 🙏 Acknowledgments

- **ClinicalBERT**: Pre-trained model for medical NLP
- **Authi 1.0**: Custom AI logic engine
- **Design**: Based on Figma specifications
- **Data**: PMB-compliant medical datasets

---

Built with ❤️ by the SaluLink Team
