import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function CheckInScreen({ navigation }) {

    const [phone, setPhone] = useState('');

    const handleNumberPress = (num) => {
        if (phone.length < 9) {
            setPhone(phone + num);
        }
    };

    const handleDelete = () => {
        setPhone(phone.slice(0, -1));
    };

    const handleClear = () => {
        setPhone('');
    };

    const handleDone = () => {
        if (phone.length === 9) {
            navigation.navigate("CheckInConfirm", { phone });
        }
    };

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Enter Phone Number</Text>

            <Text style={styles.phoneDisplay}>{phone}</Text>

            <View style={styles.keypad}>
                {[1,2,3,4,5,6,7,8,9].map((num) => (
                    <TouchableOpacity
                        key={num}
                        style={styles.key}
                        onPress={() => handleNumberPress(num.toString())}
                    >
                        <Text style={styles.keyText}>{num}</Text>
                    </TouchableOpacity>
                ))}

                <TouchableOpacity style={styles.key} onPress={handleClear}>
                    <Text style={styles.keyText}>Clear</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.key}
                    onPress={() => handleNumberPress("0")}
                >
                    <Text style={styles.keyText}>0</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.key} onPress={handleDelete}>
                    <Text style={styles.keyText}>⌫</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={[
                    styles.doneButton,
                    phone.length === 9 ? styles.doneActive : styles.doneDisabled
                ]}
                onPress={handleDone}
                disabled={phone.length !== 9}
            >
                <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' },
    title: { 
        fontSize: 22, 
        marginBottom: 20, 
        fontWeight: 'bold' 
    },
    phoneDisplay: {
        fontSize: 28,
        marginBottom: 30,
        letterSpacing: 5
    },
    keypad: {
        width: '70%',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center'
    },
    key: {
        width: '30%',
        margin: 5,
        padding: 20,
        backgroundColor: '#eee',
        alignItems: 'center',
        borderRadius: 10
    },
    keyText: { 
        fontSize: 20, 
        fontWeight: 'bold' 
    },
    doneButton: {
        marginTop: 30,
        padding: 15,
        width: '60%',
        alignItems: 'center',
        borderRadius: 10
    },
    doneActive: {
        backgroundColor: 'green'
    },
    doneDisabled: {
        backgroundColor: 'gray'
    },
    doneText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold'
    }
});