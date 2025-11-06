import { Image, StyleSheet, Text, View } from "react-native";
import { Product } from "../types";

interface ProductItemProps {
    product: Product
}

export const ProductItem: React.FC<ProductItemProps> = ({ product }) => {
    return (
        <View style={styles.container}>
            <Image
              source={{ uri: product.imageUrl }}
              style={ styles.image }
              resizeMode="cover"
            />

            <View style={styles.info}>
                <Text style={styles.name}>{product.name}</Text>
                <Text style={styles.price}>Rp {product.price.toLocaleString('id-ID')}</Text>
                <Text style={styles.description}>{product.description}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 16,
        marginVertical: 4,
        marginHorizontal: 8,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },

    image: {
        width: 80,
        height: 80,
        borderRadius: 8,
        marginRight: 12
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    price: {
        fontSize: 14,
        fontWeight: '700',
        color: '#007AFF',
        marginBottom: 4
    },
    description: {
        fontSize: 12,
        color: '#666',
        lineHeight: 16
    },
    info: {
        flex: 1,
        justifyContent: 'center',
  },
})