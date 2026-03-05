import { StyleSheet, Text, View, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <View style={styles.container}>

        <Button
            title="Customer Check In"
            onPress={() => navigation.navigate("Customer Check In")}
        />

        <View style={{ height: 20 }} />

        <Button
            title="Book Appointment"
            onPress={() => navigation.navigate("Booking")}
        />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: 'center', 
        padding: 20 
    },
    title: { 
        fontSize: 24, 
        marginBottom: 30, 
        textAlign: 'center', 
        fontWeight: 'bold' 
    }
});