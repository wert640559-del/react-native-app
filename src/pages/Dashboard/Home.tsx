import { DrawerNavigationProp } from "@react-navigation/drawer"
import { useNavigation } from "@react-navigation/native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { StyleSheet, Text, View } from "react-native"

export default function Home(){
    const navigationDrawer = useNavigation<DrawerNavigationProp<any>>()
    const navigationStack = useNavigation<NativeStackNavigationProp<any>>()

    return (
        <View style={styles.container}>
            <Text onPress={() => navigationDrawer.openDrawer()}>Home Screen</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    text: {
        color: 'navy',
        fontSize: 24
    }
})