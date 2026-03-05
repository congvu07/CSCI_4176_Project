import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LogInScreen from './Screens/LogInScreen';
import SignUpScreen from './Screens/SignUpScreen';
import HomeScreen from './Screens/HomeScreen';
import CheckInScreen from './Screens/Customer Check In Screens/CheckInScreen';
import BookingScreen from './Screens/BookingScreen';
import CheckInConfirmScreen from './Screens/Customer Check In Screens/CheckInConfirmScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Log In" component={LogInScreen} />
        <Stack.Screen name="Sign Up" component={SignUpScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Customer Check In" component={CheckInScreen} />
        <Stack.Screen name="Booking" component={BookingScreen} />
        <Stack.Screen name="CheckInConfirm" component={CheckInConfirmScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}