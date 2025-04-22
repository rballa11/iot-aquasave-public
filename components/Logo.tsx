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
