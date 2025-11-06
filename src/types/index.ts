export interface Product {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    description: string;
}

export interface ProductFormData {
    name: string;
    price: string;
    imageUrl: string;
    description: string;
}

export interface EnvironmentInfo {
    reactNativeVersion: string;
    nodeVersion: string;
    platform: string;
    typescript: boolean
}