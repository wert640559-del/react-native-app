import { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Day14() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState()
    const [refreshing, setRefreshing] = useState(false)

    const onRefresh = () => {
        setRefreshing(true)
        setTimeout(()=> {
            setRefreshing(false)
        }, 2000)
    }

    useEffect(() => {
        const controller = new AbortController() //inni kelas dari javascript
        const fetchUser = async () => {
            try {setLoading(true)
                const response = await fetch('https://jsonplaceholder.typicode.com/users', {
                    signal: controller.signal,
                    headers: {
                        'Content-Type': 'application/json'  //header menggunakan object
                    }
                })

                if(!response.ok) {
                    throw new Error(`HTTP Error! Status: ${response.status}`)  //throw sama aja denga return
                }

                const data = await response.json()
                setUsers(data)

            } catch (error: any) {
                if (error.name === 'AbortError') {
                    console.log('Request Aborted')
                    return;
                }
                setError(error.message)
                Alert.alert('Network Error', error.message || 'Failed to fetch data')
            } finally {
                setLoading(false)
            }
        }

        fetchUser()
        return () => controller.abort()
    }, [])

    if (loading) return <ActivityIndicator size="large" />;
  if (error) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Error: {error}</Text>
    </View>
  );

    return (
        // <FlatList
        //     data={users}
        //     keyExtractor={item => item.}
        // />
        <ScrollView style={styles.container} refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh}/>
        }>
            <Text style={styles.title}>Error Handling</Text>
            {users.map((v, i) => (
                <Text key={i}>{v.name}</Text>
            ))}
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10
    }
})