
export enum Tab {
  Analyzer = 'analyzer',
  Ingredients = 'ingredients',
  Myths = 'myths',
}

export interface PotentialIssue {
  name: string;
  description: string;
  confidence: string;
}

export interface AnalysisResult {
  disclaimer: string;
  potentialIssues: PotentialIssue[];
  causalFactors: string[];
  recommendedActions: string[];
  recommendedRoutine: {
    am: string[];
    pm: string[];
  };
}

export interface Myth {
  myth: string;
  debunked: string;
}
