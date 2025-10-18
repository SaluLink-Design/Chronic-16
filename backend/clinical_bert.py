"""
ClinicalBERT Analyzer
Analyzes clinical notes to identify chronic conditions
"""
import torch
import numpy as np
from typing import Dict, List
import re

# For demo purposes, we'll use a simple keyword-based approach
# In production, load the actual ClinicalBERT model
class ClinicalBERTAnalyzer:
    def __init__(self):
        self.loaded = True
        
        # Condition patterns for detection
        self.condition_patterns = {
            'Cardiovascular': {
                'Cardiac Failure': [
                    'heart failure', 'cardiac failure', 'congestive heart',
                    'left ventricular failure', 'CHF', 'diastolic heart failure',
                    'systolic heart failure', 'heart dysfunction'
                ],
                'Hypertension': [
                    'hypertension', 'high blood pressure', 'elevated BP',
                    'HTN', 'hypertensive'
                ],
                'Coronary Artery Disease': [
                    'coronary artery disease', 'CAD', 'angina', 'myocardial infarction',
                    'MI', 'atherosclerosis', 'ischemic heart', 'chest pain'
                ],
                'Cardiomyopathy': [
                    'cardiomyopathy', 'dilated cardiomyopathy', 'hypertrophic cardiomyopathy',
                    'restrictive cardiomyopathy'
                ],
                'Dysrhythmia': [
                    'arrhythmia', 'dysrhythmia', 'atrial fibrillation', 'AF',
                    'ventricular tachycardia', 'irregular heart beat', 'palpitations'
                ],
                'Hyperlipidaemia': [
                    'hyperlipidemia', 'high cholesterol', 'dyslipidemia',
                    'elevated lipids', 'hypercholesterolemia'
                ],
            },
            'Endocrine': {
                'Diabetes Mellitus Type 1': [
                    'type 1 diabetes', 'type I diabetes', 'T1D', 'T1DM',
                    'insulin dependent diabetes', 'juvenile diabetes', 'IDDM'
                ],
                'Diabetes Mellitus Type 2': [
                    'type 2 diabetes', 'type II diabetes', 'T2D', 'T2DM',
                    'non-insulin dependent', 'NIDDM', 'adult onset diabetes'
                ],
                'Diabetes Insipidus': [
                    'diabetes insipidus', 'DI', 'nephrogenic diabetes',
                    'excessive thirst', 'polyuria'
                ],
            }
        }
    
    def is_loaded(self) -> bool:
        return self.loaded
    
    def analyze_text(self, text: str) -> Dict:
        """
        Analyze clinical notes to identify chronic condition
        
        In production, this would:
        1. Tokenize text using BERT tokenizer
        2. Pass through ClinicalBERT model
        3. Extract attention weights
        4. Classify condition
        
        For demo, we use pattern matching
        """
        text_lower = text.lower()
        
        # Score each condition
        scores = {}
        for category, conditions in self.condition_patterns.items():
            for condition, patterns in conditions.items():
                score = sum(1 for pattern in patterns if pattern in text_lower)
                if score > 0:
                    scores[condition] = {
                        'score': score,
                        'category': category,
                        'confidence': min(0.95, 0.65 + (score * 0.1))
                    }
        
        # Get highest scoring condition
        if not scores:
            return {
                'condition': 'Unknown',
                'category': 'Unclassified',
                'confidence': 0.0,
                'reasoning': 'No matching chronic condition patterns found'
            }
        
        best_condition = max(scores.items(), key=lambda x: x[1]['score'])
        condition_name = best_condition[0]
        condition_data = best_condition[1]
        
        return {
            'condition': condition_name,
            'category': condition_data['category'],
            'confidence': condition_data['confidence'],
            'reasoning': f"Identified {condition_data['score']} relevant clinical indicators"
        }
    
    def get_attention_weights(self, text: str, layer: int = 0) -> np.ndarray:
        """
        Get attention weights from ClinicalBERT
        (Demo version returns mock data)
        """
        # In production, return actual attention weights from model
        tokens = text.split()[:50]  # Limit tokens
        size = len(tokens)
        
        # Generate mock attention matrix
        attention = np.random.rand(size, size)
        attention = attention / attention.sum(axis=1, keepdims=True)
        
        return attention

# Backward compatible function
def analyze_clinical_notes(notes: str) -> Dict:
    """
    Standalone function for backward compatibility
    """
    analyzer = ClinicalBERTAnalyzer()
    return analyzer.analyze_text(notes)

