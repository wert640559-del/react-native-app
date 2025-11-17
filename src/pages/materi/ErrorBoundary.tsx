import { Component, ErrorInfo, ReactNode } from "react";
import { Button, Text, View } from "react-native";


export default class ErrorBoundary extends Component {
    constructor(props: any) {
        super(props);
        this.state = { 
            hasError: false, 
            error: null 
        }
    } //kalau react pakai useState, kalay class harus pakai constructor

    static getDerivedStateFromError(error: any) {
        return {
            hasError: true,
            error
        }
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        console.error('ErrorBoundary caught:', error, errorInfo)
    }

    render(): ReactNode {
        if (this.state.hasError) {
            return (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'red' }}>
                    <Text style={{ color: 'white', fontSize: 20, marginBottom: 10 }}>Somethiqng went wrong!: {this.state.error}</Text>
                    <Button title="Retry" onPress={() => this.setState({ hasError: false, error: null })} />
                </View>
            )
        }
        return this.props.children
    }
}