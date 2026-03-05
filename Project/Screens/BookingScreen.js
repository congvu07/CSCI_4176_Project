import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

export default function BookingScreen() {

    const staff = ["Anna", "John", "Mike"];

    const generateTimeSlots = () => {
        const times = [];
        let hour = 6;
        let minutes = 0;

        while (hour < 12) {   // change to 22 for full day
            const formattedHour = hour.toString().padStart(2, '0');
            const formattedMin = minutes.toString().padStart(2, '0');

            times.push(`${formattedHour}:${formattedMin}`);

            minutes += 15;
            if (minutes === 60) {
                minutes = 0;
                hour++;
            }
        }

        return times;
    };

    const timeSlots = generateTimeSlots();

    return (
        <ScrollView horizontal>
            <View>
        
                {/* Header Row */}
                <View style={styles.row}>
                    <View style={styles.timeColumn}>
                        <Text style={styles.headerText}>Time</Text>
                    </View>

                    {staff.map((person, index) => (
                        <View key={index} style={styles.cell}>
                            <Text style={styles.headerText}>{person}</Text>
                        </View>
                    ))}
                </View>

                {/* Time Rows */}
                {timeSlots.map((time, rowIndex) => (
                    <View key={rowIndex} style={styles.row}>
            
                        <View style={styles.timeColumn}>
                            <Text>{time}</Text>
                        </View>

                        {staff.map((_, colIndex) => (
                            <TouchableOpacity
                                key={colIndex}
                                style={styles.cell}
                                onPress={() => alert(`Booked ${time}`)}
                            >
                                <Text></Text>
                            </TouchableOpacity>
                        ))}

                    </View>
                ))}

            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
    },
    timeColumn: {
        width: 80,
        padding: 10,
        borderWidth: 1,
        backgroundColor: '#f2f2f2'
    },
    cell: {
        width: 100,
        height: 50,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    headerText: {
        fontWeight: 'bold'
    }
});