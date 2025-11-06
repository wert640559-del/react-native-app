import React from "react"
import { Product } from "../types"
import { FlatList, StyleSheet, Text, View } from "react-native"
import { ProductItem } from "./ProductItem"

interface ProductListProps {
  products: Product[];
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
}

export const ProductList: React.FC<ProductListProps> = ({ products }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Daftar Produk</Text>
            <FlatList
              data={products}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <ProductItem product={item} />}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa'
    },

    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#333',
        textAlign: 'center',
        marginVertical: 16
    },

    listContent: {
        paddingBottom: 16
    }
})