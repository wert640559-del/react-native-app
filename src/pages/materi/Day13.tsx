import { DrawerNavigationProp } from "@react-navigation/drawer"
import { useNavigation } from "@react-navigation/native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { useEffect, useState } from "react"
import { ActivityIndicator, StyleSheet, Text, View } from "react-native"
import api from "../../service/api/apiClient"
import { useNetInfo } from "../../hooks/useNetInfo"

import { FlatList } from "react-native-gesture-handler"

export default function Day13(){
    const navigationDrawer = useNavigation<DrawerNavigationProp<any>>()
    const navigationStack = useNavigation<NativeStackNavigationProp<any>>()
    const [products, setProducts] = useState([])
    const [isLoading, setLoading] = useState(false)
    const { isOnline, connectionType } = useNetInfo()

    // const productApi = async () => {
    //     try {
    //         const response = await fetch('https://dummyjson.com/products', {
    //             method: 'GET',
    //             headers: {
    //                 'Content-Type': 'application/json'
    //             }
    //         })

    //         const productsData = await response.json()
    //         setProducts(productsData.products)
    //         // console.log(productsData)
    //     } catch (error) {
    //         console.log(error)
    //     }
    // }

    useEffect (() => {
        // productApi()
        getProduct()
        if (!isLoading) {
            setLoading(false);
            return
        }

    }, [])

    const getProduct = async () => {
        try {
            const productsData = await api.get('/products')
            setProducts(productsData.data.products)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Fetch API dan Networking</Text>
            <Text>Connection: {isOnline ? 'Online' : 'Offline'} ({connectionType})</Text>
            <Text onPress={() => navigationDrawer.openDrawer()}>Home Screen</Text>
            {/* {isLoading ? (
                <ActivityIndicator/>
            ) : (
                products.map((v, i) => (
                <Text key={i}>{v.title}</Text>
            ))
            )} */}
        // <FlatList
            // style={styles.container}
            data={products}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => <Text>{item.title}</Text>}
        />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10
    },
    text: {
        color: 'navy',
        fontSize: 24
    }
})