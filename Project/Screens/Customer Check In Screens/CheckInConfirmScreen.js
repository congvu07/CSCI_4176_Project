import { StyleSheet, Text, View } from 'react-native';

export default function CheckInConfirmScreen({ route }) {

    const { phone } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Check In Successful</Text>
            <Text style={styles.phone}>Phone: {phone}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center'
    },
    title: { 
        fontSize: 24, 
        fontWeight: 'bold', 
        marginBottom: 20 
    },
    phone: { 
        fontSize: 20 
    }
});