
export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
  specs: Record<string, string>;
  features: string[];
  usage: string[];
  certification: string;
}

export interface NavItem {
  label: string;
  href: string;
}
