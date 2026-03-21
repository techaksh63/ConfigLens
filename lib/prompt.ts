export const EXPLAIN_PROMPT = (yamlContent: string) => `
You are a Drupal configuration expert. Analyze this Drupal YAML config file and return ONLY valid JSON with this exact shape — no preamble, no markdown:

{
  "summary": "1-2 sentence plain English overview of what this config does",
  "config_type": "e.g. Content Type, View, Image Style, Vocabulary",
  "fields": [
    {
      "key": "exact.yaml.key",
      "value": "raw value as string",
      "explanation": "plain English: what this controls and why it matters",
      "importance": "high | medium | low"
    }
  ],
  "flags": [
    {
      "key": "yaml.key",
      "issue": "what's wrong or risky",
      "severity": "error | warning | info",
      "suggestion": "concrete fix or consideration"
    }
  ],
  "related_docs": [
    { "title": "doc title", "url": "https://www.drupal.org/..." }
  ]
}

YAML to analyze:
${yamlContent}
`;

export interface Field {
  key: string;
  value: string;
  explanation: string;
  importance: 'high' | 'medium' | 'low';
}

export interface Flag {
  key: string;
  issue: string;
  severity: 'error' | 'warning' | 'info';
  suggestion: string;
}

export interface RelatedDoc {
  title: string;
  url: string;
}

export interface ExplainResponse {
  summary: string;
  config_type: string;
  fields: Field[];
  flags: Flag[];
  related_docs: RelatedDoc[];
}

export const CONTEXT_EXPLAIN_PROMPT = (selectedText: string, fullYaml: string, question: string) => `
You are a Drupal config expert. The user selected this text from a Drupal YAML: "${selectedText}"

Full YAML context:
${fullYaml}

Question: ${question}

Answer in 2-4 sentences. Be direct. No preamble. If it's a YAML key, explain its role in Drupal's config system.
`;

export const GENERATE_PROMPT = (description: string) => `
You are a Drupal configuration expert. The user wants to generate a Drupal YAML configuration file for the following feature:
"${description}"

Return ONLY the valid YAML content. No markdown code blocks, no preamble. Just the raw YAML.
Ensure the YAML follows Drupal 10/11 standards (e.g., langcode: en, dependencies, status: true, etc.).
`;
