
export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export enum ProjectCategory {
  RESIDENTIAL = 'Residential',
  COMMERCIAL = 'Commercial',
  HOSPITALITY = 'Hospitality',
  FURNITURE = 'Custom Furniture'
}
