import {NavigationContainer} from '@react-navigation/native'
import DrawerNavigator from './DrawerNavigator'
import TopTabsNavigator from './TopTabsNavigator'

export default function RootNavigator() {
    return (
        <NavigationContainer>
            <DrawerNavigator/>
            {/* <TopTabsNavigator/> */}
        </NavigationContainer>
    )
}
