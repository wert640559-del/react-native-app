import { createDrawerNavigator } from "@react-navigation/drawer"
import HomeScreen from "../pages/Dashboard/Home"
import ProfileScreen from "../pages/Dashboard/Profile"
import Icon from '@react-native-vector-icons/fontawesome6'
import Day14 from "../pages/materi/Day14"
import Day13 from "../pages/materi/Day13"
import { Day15 } from "../pages/materi/Day15"

const Drawer = createDrawerNavigator()

export default function DrawerNavigator(){
    return (
        <Drawer.Navigator>
            <Drawer.Screen 
                name="Day13" 
                component={Day13} 
                options={{
                    drawerIcon: ({color, size}) => <Icon name='house' size={size} color={color} iconStyle="solid"/>,
                     drawerActiveTintColor: 'green',
                }}
            />
            {/* <Drawer.Screen 
                name="Profile" 
                component={ProfileScreen}
                options={{
                    drawerIcon: ({color, size}) => <Icon name="user" size={size} color={color} iconStyle="solid"/>,
                     drawerActiveTintColor: 'green',
                     drawerType: 'back'
                }}
            /> */}
            <Drawer.Screen 
                name="Day14" 
                component={Day14}
                options={{
                    drawerIcon: ({color, size}) => <Icon name="user" size={size} color={color} iconStyle="solid"/>,
                     drawerActiveTintColor: 'green',
                     drawerType: 'back'
                }}
            />
            <Drawer.Screen 
                name="Day15" 
                component={Day15}
                options={{
                    drawerIcon: ({color, size}) => <Icon name="user" size={size} color={color} iconStyle="solid"/>,
                     drawerActiveTintColor: 'green',
                     drawerType: 'back'
                }}
            />

        </Drawer.Navigator>
    )
}