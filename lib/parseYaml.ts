import yaml from 'js-yaml';

export function parseYamlContent(content: string) {
  try {
    const doc = yaml.load(content);
    return { data: doc, error: null };
  } catch (e: any) {
    return { data: null, error: e.message || 'Failed to parse YAML' };
  }
}
