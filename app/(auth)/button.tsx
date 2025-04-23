// //press button
// import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
// import { useRouter } from 'expo-router';
// import { useState } from 'react';
// import Logo from '~/components/Logo';

// const Butt = () => {
//     const router = useRouter();
//     return (
//         <View style={styles.container}>

//             <Logo style={styles.topCornerLogo} />
//             <Text style={styles.title}>Sprinklerify</Text>
//             <Text style={styles.label}>Welcome to Sprinklerify!</Text>
//             <Text style={styles.label}>Please select an option:</Text>

//             <TouchableOpacity
//                 style={styles.button}
//                 onPress={() => router.replace('/(auth)/login')}>
//                 <Text style={styles.buttonText}>Login</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//                 style={styles.button}
//                 onPress={() => router.replace('/(auth)/login')}>
//                 <Text style={styles.buttonText}>Sign Up</Text>
//             </TouchableOpacity>
//         </View>
//     );
// }
// export default Butt;
// const styles = StyleSheet.create({
//     topCornerLogo: {marginBottom: 200, marginLeft: 285},
//     container: {
//         flex: 1,
//         padding: 24,
//         backgroundColor: '#fff',
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     title: {
//         fontSize: 24,
//         fontWeight: 'bold',
//         marginBottom: 24,
//     },
//     label: {
//         fontSize: 18,
//         marginBottom: 12,
//     },
//     button: {
//         backgroundColor: '#d3d3d3',
//         paddingVertical: 12,
//         paddingHorizontal: 24,
//         borderRadius: 30,
//         marginVertical: 8,
//         width: '80%',
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
//     buttonText: {
//         fontSize: 18,
//         color: '#000',
//         fontWeight: 'bold',
//     },
// });

import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Logo from '~/components/Logo';

const ToggleButtonsScreen = () => {
    const [activeButton, setActiveButton] = useState<'button1' | 'button2' | null>(null);
    const router = useRouter();
    return (
        <View style={styles.container}>
            <Logo style={{ marginBottom: 40, marginLeft: 285 }} />
            <TouchableOpacity
                style={[
                    styles.button,
                    activeButton === 'button1' ? styles.active : styles.inactive,
                    {marginBottom: 20},
                ]}
                onPress={() => setActiveButton('button1')}
            >
                <Text style={[styles.text, {marginLeft: 40, marginTop: 70}]}>Dampening</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[
                    styles.button,
                    activeButton === 'button2' ? styles.active : styles.inactive,
                    { marginTop: 20, marginBottom: 60 }, 
                ]}
                //onPress={() => setActiveButton('button2')}
                onPress={() => {
                    if (activeButton === 'button2') {
                        Alert.alert(
                          "Cancel Emergency?",
                          "Do you want to cancel Emergency?",
                          [
                            {
                              text: "No",
                              style: "cancel"
                            },
                            {
                              text: "Yes",
                              onPress: () => setActiveButton(null)
                            }
                          ]
                        );
                    } else {
                        Alert.alert(
                            "Confirm",
                            "Do you want to activate the Emergency Action?",
                            [
                              {
                                text: "Cancel",
                                onPress: () => console.log("Cancelled"),
                                style: "cancel"
                              },
                              {
                                text: "OK",
                                onPress: () => setActiveButton('button2')
                              }
                            ]
                          );
                    }
            
                  }}
            >
                <Text style={[styles.text, { marginLeft: 40, marginTop: 70} ]}>Emergency</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.nextButton}
                onPress={() => router.replace('/(auth)/map')}>
                <Text style={styles.nextButtonText}>Map →</Text>
            </TouchableOpacity>
        </View>
    );
};

export default ToggleButtonsScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
        backgroundColor: '#fff',
    },
    button: {
        width: 160, 
        height: 160,
        borderRadius: 80,
    },

    active: {
        backgroundColor: '#4682B4', // steel blue when active
    },
    inactive: {
        backgroundColor: '#d3d3d3', // light gray when inactive
    },
    text: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16, 
        fontFamily: 'Iowan Old Style',
    },
    nextButton: {
      alignSelf: 'flex-end',
      backgroundColor: '#ADD8E6',
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 20,
      marginTop: 5,
      marginRight: 20,
    },
    nextButtonText: {
      fontSize: 14,
    },
});
