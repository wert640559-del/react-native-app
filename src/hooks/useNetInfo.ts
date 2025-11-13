import NetInfo from "@react-native-community/netinfo";
import { useEffect, useState } from "react";

export const useNetInfo = () => {
    const [isOnline, setIsOnline] = useState(false)
    const [connectionType, setConnectionType] = useState('unknown')

    useEffect(() => {
        const unsubscribe = NetInfo.addEventListener(state => {
            const reachable = state.isConnected && state.isInternetReachable;
            setIsOnline(reachable!)
            setConnectionType(state.type || 'unknown')
        })

        // NetInfo.fetch().then(state => {
        //     setIsOnline(state.isConnected && state.isInternetReachable);
        //     setConnectionType(state.type);
        // })

        return () => unsubscribe()
    }, [])

    return { isOnline, connectionType }
}