import React, { useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { ProductList } from './src/components/ProductList';
import { Product, ProductFormData } from './src/types';
import { initialProducts } from './src/data/initialProducts';
import { AddProductModal } from './src/components/AddProductModal';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const generateId = (): string => {
    return Date.now().toString() + Math.random().toString(36).substring(2, 9);
  };

  const handleAddProduct = async (formData: ProductFormData): Promise<void> => {
    // Delay 1 detik untuk melihat loading
    await new Promise<void>((resolve) => setTimeout(resolve, 1000));
    
    const newProduct: Product = {
      id: generateId(),
      name: formData.name,
      price: Number(formData.price),
      imageUrl: formData.imageUrl,
      description: formData.description
    };

    setProducts(prev => [newProduct, ...prev]);
  };

  const handleUpdateProduct = async (productId: string, formData: ProductFormData): Promise<void> => {
    // Delay 1 detik untuk melihat loading
    await new Promise<void>((resolve) => setTimeout(resolve, 1000));
    
    setProducts(prev => 
      prev.map(product => 
        product.id === productId 
          ? {
              ...product,
              name: formData.name,
              price: Number(formData.price),
              imageUrl: formData.imageUrl,
              description: formData.description
            }
          : product
      )
    );
    setEditingProduct(null);
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setModalVisible(true);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(product => product.id !== productId));
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setEditingProduct(null);
  };

  const handleAddButtonPress = () => {
    setEditingProduct(null);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa"/>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Rits Shop</Text>
        <Text
          style={styles.addButton}
          onPress={handleAddButtonPress}
        >
          Tambah Product
        </Text>
      </View>

      {/* ProductList */}
      <ProductList 
        products={products}
        onEditProduct={handleEditProduct}
        onDeleteProduct={handleDeleteProduct}
      />

      {/* Add Product Modal */}
      <AddProductModal
        visible={modalVisible}
        onClose={handleCloseModal}
        onAddProduct={handleAddProduct}
        editingProduct={editingProduct}
        onUpdateProduct={handleUpdateProduct}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },

  addButton: {
    backgroundColor: '#007AFF',
    color: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default App;