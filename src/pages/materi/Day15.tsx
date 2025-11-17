import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Button, Pressable, StyleSheet, Text, View } from 'react-native';

export const Day15 = () => {
    const [token, setToken] = useState('')
    const [user, setUser] = useState('')

    const storeData = async() => {
        try {
            await AsyncStorage.setItem('token', 'user-token')
            setToken('user-token')
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        storeData()
        storeDataJSON()
    }, []) 

    const getData = async() => {
        try {
            const value = await AsyncStorage.getItem('token')
            console.log(JSON.stringify(value))
            setToken(JSON.stringify(value))
        } catch (error) {
            console.log(error)
        }
    }

    // Store Data 
    const storeDataJSON = async() => {
        try {
            await AsyncStorage.setItem('user', JSON.stringify({
                token: 'user-app-token',
                name: 'Muharits',
                email: 'example@gmail.com',
                phone: '08537492742'
            }))
        } catch (err) {
            console.log(err)
        }
    }

    const getDataJSON = async() => {
        try {
            const jsonValue = await AsyncStorage.getItem('user')
            console.log(jsonValue)
            setUser(jsonValue)
        } catch (error) {
            console.log(error)
        }
    }

    //remove data
    const removeData = async() => {
        const keys = ['token', 'user']
        try {
            // await AsyncStorage.removeItem('token')
            // await AsyncStorage.removeItem('user')
            await AsyncStorage.multiRemove(keys)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <View style={{flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'white'}}>
            <Text>Day 15</Text>
            <Text style={{fontSize: 28}} onPress={getData}>Get Token</Text>
            <Text>{token}</Text>
            <Text style={{fontSize: 28}} onPress={getDataJSON}>Get User</Text>
            <Text>{user}</Text>

            {/* <Pressable onPress={() => removeData()}>
                <Text style={{padding: 10, backgroundColor: 'red', marginTop: 10}}>Remove Token</Text>
            </Pressable> */}
            <Button title='clear storage' onPress={async() => await AsyncStorage.clear()}/>
        </View>
    )
}

