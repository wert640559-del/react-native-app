import { createDrawerNavigator } from "@react-navigation/drawer"
import HomeScreen from "../pages/Dashboard/Home"
import ProfileScreen from "../pages/Dashboard/Profile"
import Icon from '@react-native-vector-icons/fontawesome6'

const Drawer = createDrawerNavigator()

export default function DrawerNavigator(){
    return (
        <Drawer.Navigator>
            <Drawer.Screen 
                name="Home" 
                component={HomeScreen} 
                options={{
                    drawerIcon: ({color, size}) => <Icon name='house' size={size} color={color} iconStyle="solid"/>,
                     drawerActiveTintColor: 'green',
                }}
            />
            <Drawer.Screen 
                name="Profile" 
                component={ProfileScreen}
                options={{
                    drawerIcon: ({color, size}) => <Icon name="user" size={size} color={color} iconStyle="solid"/>,
                     drawerActiveTintColor: 'green',
                     drawerType: 'back'
                }}
                
            />
        </Drawer.Navigator>
    )
}