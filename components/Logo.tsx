import {StyleSheet, ImageBackground, ViewStyle} from 'react-native';

type LogoProps = {
    style?: ViewStyle | ViewStyle[];
};


const Logo = ({ style }: LogoProps) => {
    return (
        <ImageBackground
            source={require('./aquasave.png')}
            style={[styles.logo, style]}
            resizeMode="cover"
        ></ImageBackground>
    );
};

export default Logo;

const styles = StyleSheet.create({
    logo: { width: 60, height: 60, borderRadius: 80, backgroundColor: "#ADD8E6", marginBottom: 24 },
 });
 
// import React from 'react';
// import {
//     StyleSheet,
//     ImageBackground,
//     ViewStyle,
//     TouchableOpacity, // import TouchableOpacity
//     GestureResponderEvent,
// } from 'react-native';

// type LogoProps = {
//     style?: ViewStyle | ViewStyle[];
//     onPress?: (event: GestureResponderEvent) => void; // optional onPress prop
// };

// const Logo = ({ style, onPress }: LogoProps) => {
//     return (
//         <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
//             <ImageBackground
//                 source={require('./aquasave.png')}
//                 style={[styles.logo, style]}
//                 resizeMode="cover"
//             />
//         </TouchableOpacity>
//     );
// };

// export default Logo;

// const styles = StyleSheet.create({
//     logo: {
//         width: 60,
//         height: 60,
//         borderRadius: 80,
//         backgroundColor: "#ADD8E6",
//         marginBottom: 24,
//     },
// });
