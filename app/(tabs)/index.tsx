import { Image, StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <View>
      <View style={styles.Header}>
        <Image style={styles.logo} source={require('../../assets/images/logo.png')}/>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  Header: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
    padding: 10,
    gap: 8,
  },
  logo: {
    width: 150,
    height: 150,

  }

});
