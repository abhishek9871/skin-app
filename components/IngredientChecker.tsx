import React, { useState, useCallback } from 'react';
import { checkIngredient } from '../services/geminiService';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Spinner } from './ui/Spinner';

export const IngredientChecker: React.FC = () => {
  const [ingredient, setIngredient] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!ingredient.trim()) {
      setError('Please enter an ingredient name.');
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const ingredientInfo = await checkIngredient(ingredient);
      setResult(ingredientInfo);
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [ingredient]);

  return (
    <Card>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-brand-text">Decode Your Skincare</h2>
        <p className="text-brand-text-light mt-1">Enter an ingredient to learn what it does.</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          className="flex-grow p-3 bg-white text-brand-text border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-transparent transition placeholder:text-gray-400"
          placeholder="e.g., Hyaluronic Acid"
          value={ingredient}
          onChange={(e) => setIngredient(e.target.value)}
          onKeyUp={(e) => e.key === 'Enter' && handleSubmit()}
          disabled={loading}
        />
        <Button onClick={handleSubmit} isLoading={loading} disabled={loading} className="sm:w-auto">
          Check Ingredient
        </Button>
      </div>
      
      {error && <div className="mt-4 text-red-500 bg-red-100 p-3 rounded-lg text-center">{error}</div>}

      <div className="mt-6">
        {loading && <Spinner />}
        {result && (
          <div
            className="prose max-w-none p-4 bg-gray-50 rounded-lg border border-gray-200 animate-fade-in"
            dangerouslySetInnerHTML={{ __html: result }}
          />
        )}
      </div>
    </Card>
  );
};