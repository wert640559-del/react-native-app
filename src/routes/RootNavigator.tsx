import {NavigationContainer} from '@react-navigation/native'
import BottomTabsNavigator from './BottomTabsNavigator'

export default function RootNavigator() {
    return (
        <NavigationContainer>
            <BottomTabsNavigator/>
        </NavigationContainer>
    )
}
