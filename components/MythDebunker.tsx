
import React, { useState, useCallback, useEffect } from 'react';
import { getMyth } from '../services/geminiService';
import type { Myth } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Spinner } from './ui/Spinner';

export const MythDebunker: React.FC = () => {
  const [myth, setMyth] = useState<Myth | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMyth = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const newMyth = await getMyth();
      setMyth(newMyth);
    } catch (err) {
      setError('Could not fetch a myth. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Card>
       <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-brand-text">Myth vs. Fact</h2>
        <p className="text-brand-text-light mt-1">Let's bust some common skincare myths!</p>
      </div>
      
      {loading && <Spinner />}
      
      {error && <div className="text-red-500 bg-red-100 p-3 rounded-lg text-center">{error}</div>}
      
      {myth && !loading && (
        <div className="space-y-6 animate-fade-in">
          <div>
            <h3 className="text-lg font-semibold text-red-500">The Myth 🧐</h3>
            <blockquote className="mt-2 border-l-4 border-red-300 pl-4 italic text-gray-700">
                "{myth.myth}"
            </blockquote>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-green-600">The Fact ✅</h3>
            <p className="mt-2 text-brand-text-light">{myth.debunked}</p>
          </div>
        </div>
      )}

      <div className="mt-8 text-center">
        <Button onClick={fetchMyth} isLoading={loading} variant="secondary">
          Bust Another Myth!
        </Button>
      </div>
    </Card>
  );
};
