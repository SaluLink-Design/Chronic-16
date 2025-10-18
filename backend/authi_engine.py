"""
Authi 1.0 - AI Logic Layer
Maps clinical findings to ICD-10 codes, treatment protocols, and medicine lists
"""
from typing import List, Dict
import csv
import os

class AuthiEngine:
    def __init__(self):
        self.loaded = True
        self.data_dir = os.path.join(os.path.dirname(__file__), '..')
        
        # ICD-10 Code Mappings
        self.icd_mappings = {
            'Cardiovascular': {
                'Cardiac Failure': [
                    {'code': 'I11.0', 'description': 'Hypertensive heart disease with (congestive) heart failure'},
                    {'code': 'I13.0', 'description': 'Hypertensive heart and renal disease with (congestive) heart failure'},
                    {'code': 'I50.0', 'description': 'Congestive heart failure'},
                    {'code': 'I50.1', 'description': 'Left ventricular failure'},
                    {'code': 'I50.9', 'description': 'Heart failure, unspecified'},
                ],
                'Hypertension': [
                    {'code': 'I10', 'description': 'Essential (primary) hypertension'},
                    {'code': 'I11.0', 'description': 'Hypertensive heart disease with (congestive) heart failure'},
                    {'code': 'I11.9', 'description': 'Hypertensive heart disease without (congestive) heart failure'},
                    {'code': 'I12.0', 'description': 'Hypertensive renal disease with renal failure'},
                    {'code': 'I12.9', 'description': 'Hypertensive renal disease without renal failure'},
                ],
                'Coronary Artery Disease': [
                    {'code': 'I20.0', 'description': 'Unstable angina'},
                    {'code': 'I20.8', 'description': 'Other forms of angina pectoris'},
                    {'code': 'I25.0', 'description': 'Atherosclerotic cardiovascular disease, so described'},
                    {'code': 'I25.1', 'description': 'Atherosclerotic heart disease'},
                    {'code': 'I25.2', 'description': 'Old myocardial infarction'},
                ],
                'Cardiomyopathy': [
                    {'code': 'I25.5', 'description': 'Ischaemic cardiomyopathy'},
                    {'code': 'I42.0', 'description': 'Dilated cardiomyopathy'},
                    {'code': 'I42.1', 'description': 'Obstructive hypertrophic cardiomyopathy'},
                    {'code': 'I42.2', 'description': 'Other hypertrophic cardiomyopathy'},
                    {'code': 'I42.9', 'description': 'Cardiomyopathy, unspecified'},
                ],
                'Dysrhythmia': [
                    {'code': 'I47.2', 'description': 'Ventricular tachycardia'},
                    {'code': 'I48.0', 'description': 'Paroxysmal atrial fibrillation'},
                    {'code': 'I48.1', 'description': 'Persistent atrial fibrillation'},
                    {'code': 'I48.2', 'description': 'Chronic atrial fibrillation'},
                    {'code': 'I48.9', 'description': 'Atrial fibrillation and atrial flutter, unspecified'},
                ],
                'Hyperlipidaemia': [
                    {'code': 'E78.0', 'description': 'Pure hypercholesterolaemia'},
                    {'code': 'E78.1', 'description': 'Pure hyperglyceridaemia'},
                    {'code': 'E78.2', 'description': 'Mixed hyperlipidaemia'},
                    {'code': 'E78.4', 'description': 'Other hyperlipidaemia'},
                    {'code': 'E78.5', 'description': 'Hyperlipidaemia, unspecified'},
                ],
            },
            'Endocrine': {
                'Diabetes Mellitus Type 1': [
                    {'code': 'E10.0', 'description': 'Insulin-dependent diabetes mellitus with coma'},
                    {'code': 'E10.1', 'description': 'Insulin-dependent diabetes mellitus with ketoacidosis'},
                    {'code': 'E10.9', 'description': 'Insulin-dependent diabetes mellitus without complications'},
                    {'code': 'O24.0', 'description': 'Pre-existing diabetes mellitus, insulin-dependent'},
                ],
                'Diabetes Mellitus Type 2': [
                    {'code': 'E11.0', 'description': 'Non-insulin-dependent diabetes mellitus with coma'},
                    {'code': 'E11.1', 'description': 'Non-insulin-dependent diabetes mellitus with ketoacidosis'},
                    {'code': 'E11.9', 'description': 'Non-insulin-dependent diabetes mellitus without complications'},
                    {'code': 'O24.1', 'description': 'Pre-existing diabetes mellitus, non-insulin-dependent'},
                ],
                'Diabetes Insipidus': [
                    {'code': 'E23.2', 'description': 'Diabetes insipidus'},
                    {'code': 'N25.1', 'description': 'Nephrogenic diabetes insipidus'},
                ],
            }
        }
    
    def is_loaded(self) -> bool:
        return self.loaded
    
    def get_icd_codes(self, condition: str, category: str) -> List[Dict]:
        """
        Get ICD-10 codes for a given condition
        """
        if category in self.icd_mappings and condition in self.icd_mappings[category]:
            return self.icd_mappings[category][condition]
        return []
    
    def validate_icd_codes(self, condition: str, selected_codes: List[str]) -> bool:
        """
        Validate that selected ICD-10 codes are appropriate for the condition
        """
        # Get all valid codes for condition
        category = self._get_category_for_condition(condition)
        if not category:
            return False
        
        valid_codes = [code['code'] for code in self.get_icd_codes(condition, category)]
        
        # Check all selected codes are valid
        return all(code in valid_codes for code in selected_codes)
    
    def validate_treatments(self, condition: str, treatments: Dict) -> bool:
        """
        Validate that selected treatments are appropriate
        """
        # In production, check against treatment basket datasets
        # For demo, simple validation
        return bool(treatments.get('diagnostic') or treatments.get('ongoing'))
    
    def validate_medicines(self, condition: str, medicines: List[Dict]) -> bool:
        """
        Validate medicines and check plan coverage
        """
        # In production, validate against medicine lists
        # For demo, check structure
        return all('name' in med and 'activeIngredient' in med for med in medicines)
    
    def _get_category_for_condition(self, condition: str) -> str:
        """
        Get category for a condition
        """
        for category, conditions in self.icd_mappings.items():
            if condition in conditions:
                return category
        return None
    
    def load_csv_data(self, filename: str) -> List[Dict]:
        """
        Load data from CSV file
        """
        filepath = os.path.join(self.data_dir, filename)
        data = []
        
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                reader = csv.DictReader(f)
                data = list(reader)
        except Exception as e:
            print(f"Error loading {filename}: {e}")
        
        return data

