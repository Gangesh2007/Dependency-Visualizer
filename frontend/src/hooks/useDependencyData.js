import { useState } from 'react';
import { api } from '../services/api';
import { toast } from 'sonner';

export function useDependencyData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');

  const uploadFile = async (projectPath) => {
    const trimmedPath = projectPath?.trim();

    if (!trimmedPath) {
      toast.error('Please enter a project path.');
      return;
    }

    setIsLoading(true);
    setLoadingStep('Connecting to backend...');

    try {
      const result = await api.analyzeDependencies(trimmedPath);
      setData(result);
      toast.success('Dependency graph analyzed successfully!');
    } catch (error) {
      setData(null);
      toast.error(error.message || 'Failed to analyze project');
      console.error(error);
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  const reset = () => setData(null);

  return {
    data,
    isLoading,
    loadingStep,
    uploadFile,
    reset,
  };
}
