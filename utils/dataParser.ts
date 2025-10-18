// Utility functions to parse CSV data

import conditionsCardiovascular from '../Cardiovascular CONDITIONS.csv';
import conditionsEndocrine from '../Endocrine CONDITIONS.csv';
import treatmentsCardiovascular from '../Cardiovascular TREATMENT.csv';
import treatmentsEndocrine from '../Endocrine TREATMENT.csv';
import medicinesCardiovascular from '../Cardiovascular MEDICINE.csv';
import medicinesEndocrine from '../Endocrine MEDICINE.csv';

export function parseConditionData(category: string) {
  // In production, parse actual CSV files
  // For now, return mock data structure

  const cardiovascularConditions = {
    'Cardiac Failure': [
      { code: 'I11.0', description: 'Hypertensive heart disease with (congestive) heart failure' },
      { code: 'I13.0', description: 'Hypertensive heart and renal disease with (congestive) heart failure' },
      { code: 'I50.0', description: 'Congestive heart failure' },
      { code: 'I50.1', description: 'Left ventricular failure' },
      { code: 'I50.9', description: 'Heart failure, unspecified' },
    ],
    'Hypertension': [
      { code: 'I10', description: 'Essential (primary) hypertension' },
      { code: 'I11.0', description: 'Hypertensive heart disease with (congestive) heart failure' },
      { code: 'I11.9', description: 'Hypertensive heart disease without (congestive) heart failure' },
      { code: 'I12.0', description: 'Hypertensive renal disease with renal failure' },
      { code: 'I12.9', description: 'Hypertensive renal disease without renal failure' },
    ],
    'Coronary Artery Disease': [
      { code: 'I20.0', description: 'Unstable angina' },
      { code: 'I20.8', description: 'Other forms of angina pectoris' },
      { code: 'I25.0', description: 'Atherosclerotic cardiovascular disease, so described' },
      { code: 'I25.1', description: 'Atherosclerotic heart disease' },
      { code: 'I25.2', description: 'Old myocardial infarction' },
    ],
  };

  const endocrineConditions = {
    'Diabetes Mellitus Type 1': [
      { code: 'E10.0', description: 'Insulin-dependent diabetes mellitus with coma' },
      { code: 'E10.1', description: 'Insulin-dependent diabetes mellitus with ketoacidosis' },
      { code: 'E10.9', description: 'Insulin-dependent diabetes mellitus without complications' },
    ],
    'Diabetes Mellitus Type 2': [
      { code: 'E11.0', description: 'Non-insulin-dependent diabetes mellitus with coma' },
      { code: 'E11.1', description: 'Non-insulin-dependent diabetes mellitus with ketoacidosis' },
      { code: 'E11.9', description: 'Non-insulin-dependent diabetes mellitus without complications' },
    ],
  };

  return category === 'Cardiovascular' ? cardiovascularConditions : endocrineConditions;
}

export function parseTreatmentData(condition: string, category: string) {
  // Mock treatment data
  const cardiovascularTreatments: any = {
    'Cardiac Failure': {
      diagnostic: [
        { code: '4171', description: 'U & E only', covered: '1', price: 'R120' },
        { code: '1232', description: 'ECG - Electrocardiogram', covered: '1', price: 'R150' },
        { code: '3620', description: 'Echocardiography', covered: '1', price: 'R800' },
        { code: '4488', description: 'B-Type natriuretic peptide', covered: '1', price: 'R350' },
        { code: '3755', description: 'Full blood count', covered: '1', price: 'R80' },
      ],
      ongoing: [
        { code: '4171', description: 'U & E only', covered: '4', specialists: '0' },
        { code: '1232', description: 'ECG - Electrocardiogram', covered: '3', specialists: '0' },
        { code: '3620', description: 'Echocardiography', covered: '2', specialists: '0' },
        { code: '4188', description: 'Urine analysis (dipstick)', covered: '4', specialists: '0' },
      ],
    },
    'Hypertension': {
      diagnostic: [
        { code: '1232', description: 'ECG - Electrocardiogram', covered: '1', price: 'R150' },
        { code: '4057', description: 'Glucose - random/fasting', covered: '1', price: 'R60' },
        { code: '4027', description: 'Total cholesterol', covered: '1', price: 'R70' },
        { code: '4171', description: 'U & E only', covered: '1', price: 'R120' },
        { code: '4188', description: 'Urine analysis (dipstick)', covered: '1', price: 'R40' },
      ],
      ongoing: [
        { code: '1232', description: 'ECG - Electrocardiogram', covered: '1', specialists: '1' },
        { code: '4057', description: 'Glucose - random/fasting', covered: '1', specialists: '1' },
        { code: '4027', description: 'Total cholesterol', covered: '1', specialists: '1' },
        { code: '4171', description: 'U & E only', covered: '1', specialists: '1' },
        { code: '1237', description: '24 Hour ambulatory blood pressure', covered: '1', specialists: '1' },
      ],
    },
  };

  const endocrineTreatments: any = {
    'Diabetes Mellitus Type 1': {
      diagnostic: [
        { code: '1232', description: 'ECG - Electrocardiogram', covered: '1', price: 'R150' },
        { code: '4261', description: 'Microalbuminuria', covered: '1', price: 'R180' },
        { code: '4188', description: 'Urine analysis (dipstick)', covered: '1', price: 'R40' },
        { code: '4026', description: 'LDL cholesterol', covered: '1', price: 'R70' },
        { code: '4171', description: 'U & E only', covered: '1', price: 'R120' },
      ],
      ongoing: [
        { code: '4064', description: 'HbA1c', covered: '4', specialists: '4' },
        { code: '4188', description: 'Urine analysis (dipstick)', covered: '4', specialists: '1' },
        { code: '3014', description: 'Tonometry', covered: '1', specialists: '1' },
        { code: 'DFSC1', description: 'Diabetes Educator', covered: '1', specialists: '1' },
      ],
    },
    'Diabetes Mellitus Type 2': {
      diagnostic: [
        { code: '1232', description: 'ECG - Electrocardiogram', covered: '1', price: 'R150' },
        { code: '4261', description: 'Microalbuminuria', covered: '1', price: 'R180' },
        { code: '4027', description: 'Total cholesterol', covered: '1', price: 'R70' },
        { code: '4171', description: 'U & E only', covered: '1', price: 'R120' },
        { code: '4057', description: 'Glucose - random/fasting', covered: '1', price: 'R60' },
      ],
      ongoing: [
        { code: '4064', description: 'HbA1c', covered: '4', specialists: '1' },
        { code: '4188', description: 'Urine analysis (dipstick)', covered: '4', specialists: '1' },
        { code: '3014', description: 'Tonometry', covered: '1', specialists: '1' },
        { code: '84200', description: 'Dietitian', covered: '1', specialists: '1' },
      ],
    },
  };

  const treatments = category === 'Cardiovascular' ? cardiovascularTreatments : endocrineTreatments;
  return treatments[condition] || { diagnostic: [], ongoing: [] };
}

export function parseMedicineData(condition: string, category: string) {
  // Mock medicine data
  const cardiovascularMedicines: any = {
    'Cardiac Failure': [
      {
        id: 'med-1',
        name: 'Enalapril 10mg',
        activeIngredient: 'Enalapril',
        class: 'ACE inhibitors: Plain',
        cdaCore: 'R 65.00',
        cdaExecutive: 'R 75.00',
        excludedPlans: [],
      },
      {
        id: 'med-2',
        name: 'Bisoprolol 5mg',
        activeIngredient: 'Bisoprolol',
        class: 'Beta blocking agents: Selective',
        cdaCore: 'R 60.00',
        cdaExecutive: 'R 70.00',
        excludedPlans: [],
      },
      {
        id: 'med-3',
        name: 'Furosemide 40mg',
        activeIngredient: 'Furosemide',
        class: 'High-ceiling diuretics',
        cdaCore: 'R 20.00',
        cdaExecutive: 'R 40.00',
        excludedPlans: [],
      },
      {
        id: 'med-4',
        name: 'Spironolactone 25mg',
        activeIngredient: 'Spironolactone',
        class: 'Potassium sparing agents',
        cdaCore: 'R 120.00',
        cdaExecutive: 'R 120.00',
        excludedPlans: [],
      },
    ],
    'Hypertension': [
      {
        id: 'med-5',
        name: 'Amlodipine 10mg',
        activeIngredient: 'Amlodipine',
        class: 'Selective calcium channel blockers',
        cdaCore: 'R 80.00',
        cdaExecutive: 'R 80.00',
        excludedPlans: [],
      },
      {
        id: 'med-6',
        name: 'Losartan 50mg',
        activeIngredient: 'Losartan',
        class: 'Angiotensin II antagonists: Plain',
        cdaCore: 'R 75.00',
        cdaExecutive: 'R 110.00',
        excludedPlans: [],
      },
      {
        id: 'med-7',
        name: 'Hydrochlorothiazide 25mg',
        activeIngredient: 'Hydrochlorothiazide',
        class: 'Low-ceiling diuretics: Thiazides',
        cdaCore: 'R 15.00',
        cdaExecutive: 'R 15.00',
        excludedPlans: [],
      },
    ],
  };

  const endocrineMedicines: any = {
    'Diabetes Mellitus Type 1': [
      {
        id: 'med-8',
        name: 'Insulin Glargine (Optisulin)',
        activeIngredient: 'Insulin Glargine',
        class: 'Anti-diabetic agents: Long-acting Insulins',
        cdaCore: 'R 440.00',
        cdaExecutive: 'R 440.00',
        excludedPlans: [],
      },
      {
        id: 'med-9',
        name: 'Insulin Aspart (Novorapid)',
        activeIngredient: 'Insulin Aspart',
        class: 'Anti-diabetic agents: Fast-acting Insulins',
        cdaCore: 'R 395.00',
        cdaExecutive: 'R 400.00',
        excludedPlans: ['core'],
      },
      {
        id: 'med-10',
        name: 'Glucose Test Strips',
        activeIngredient: 'Glucose strips',
        class: 'Blood glucose monitoring agents',
        cdaCore: 'R 30.00',
        cdaExecutive: 'R 200.00',
        excludedPlans: [],
      },
    ],
    'Diabetes Mellitus Type 2': [
      {
        id: 'med-11',
        name: 'Metformin 850mg',
        activeIngredient: 'Metformin',
        class: 'Anti-diabetic agents: Biguanides',
        cdaCore: 'R 50.00',
        cdaExecutive: 'R 50.00',
        excludedPlans: [],
      },
      {
        id: 'med-12',
        name: 'Gliclazide MR 60mg',
        activeIngredient: 'Gliclazide',
        class: 'Anti-diabetic agents: Sulfonamides',
        cdaCore: 'R 125.00',
        cdaExecutive: 'R 125.00',
        excludedPlans: [],
      },
      {
        id: 'med-13',
        name: 'Pioglitazone 30mg',
        activeIngredient: 'Pioglitazone',
        class: 'Anti-diabetic agents: Thiazolidinediones',
        cdaCore: 'R 200.00',
        cdaExecutive: 'R 215.00',
        excludedPlans: [],
      },
    ],
  };

  const medicines = category === 'Cardiovascular' ? cardiovascularMedicines : endocrineMedicines;
  return medicines[condition] || [];
}

// Function to load and parse actual CSV files (for production use)
export async function loadCSVData(fileName: string) {
  try {
    const response = await fetch(`/${fileName}`);
    const text = await response.text();
    return parseCSV(text);
  } catch (error) {
    console.error('Error loading CSV:', error);
    return [];
  }
}

function parseCSV(text: string) {
  const lines = text.split('\n');
  const headers = lines[0].split(',').map(h => h.trim());
  
  return lines.slice(1).map(line => {
    const values = line.split(',');
    const obj: any = {};
    headers.forEach((header, index) => {
      obj[header] = values[index]?.trim();
    });
    return obj;
  }).filter(obj => Object.values(obj).some(v => v)); // Filter empty rows
}

