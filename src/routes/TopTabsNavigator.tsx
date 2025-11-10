import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs"

// screen components
import HomeScreen from "../pages/Dashboard/Home"
import ProfileScreen from "../pages/Dashboard/Profile"

const Toptabs = createMaterialTopTabNavigator()

export default function TopTabsNavigator() {
    return (
        <Toptabs.Navigator>
            <Toptabs.Screen name="Home" component={HomeScreen}/>
            <Toptabs.Screen name="Profile" component={ProfileScreen}/>
        </Toptabs.Navigator>
    )
}
