export interface NavItem {
    name: string;
    href: string;
}

export interface ImageProps {
    src: string;
    alt: string;
    className?: string;
}

// Updated Product interface to include Arabic category and ensure all required fields are present
export interface Product {
  id: string;
  name: string;
  name_ar?: string; // هذا ضفناه سابقاً
  price: number;
  image?: string;
  // ... باقي الأشياء القديمة ...
  
  // ضف هذين السطرين الجديدين:
  description?: string;
  description_ar?: string;
}

export interface CartItem extends Product {
    quantity: number;
}