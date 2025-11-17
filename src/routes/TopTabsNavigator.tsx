import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs"

// screen components
// import HomeScreen from "../pages/Dashboard/Home"
// import ProfileScreen from "../pages/Dashboard/Profile"
import Day13 from "../pages/materi/Day13"
import Day14 from "../pages/materi/Day14"

const Toptabs = createMaterialTopTabNavigator()

export default function TopTabsNavigator() {
    return (
        <Toptabs.Navigator>
            <Toptabs.Screen name="Home" component={Day13}/>
            <Toptabs.Screen name="Profile" component={Day14}/>
        </Toptabs.Navigator>
    )
}
