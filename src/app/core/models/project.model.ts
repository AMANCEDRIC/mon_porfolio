export interface Project {
  id: string;
  title: string;
  slug: string;
  iconName: 'truck' | 'pen-tool' | 'package' | string; 
  shortDescription: string;
  liveUrl?: string;
}
