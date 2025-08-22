import { Image, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View>
      <View style={styles.Header}>
        <Image style={styles.logo} source={require('../../assets/images/logo.png')}/>
        <Text style={styles.texto}>Seja Bem vindo</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  Header: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 80,
    padding: 10,
    gap: 8,
  },
  logo: {
    width: 180,
    height: 180,

  },
  texto:{
    marginTop: 20,
    fontSize: 30,
    fontWeight: 'bold',
  }

});
