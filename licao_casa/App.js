import { SafeAreaView, Text, View, ScrollView, Image, TouchableOpacity } from 'react-native';
import mascara from './css/estilo';

export default function App() {
  return (
    <SafeAreaView style={mascara.container}>
      
      <View style={mascara.logoContainer}>
        <Image source={require('./img/mulher.jpg')} style={mascara.logo} />
        <Text style={mascara.logoText}>Salão de Beleza</Text>
      </View>

      
      <ScrollView contentContainerStyle={mascara.grid}>
      <View>
        <TouchableOpacity style={mascara.card}>
          <Image source={require('./img/ans.jpg')} style={mascara.icon} />
          <Text style={mascara.text}>SOBRE NÓS</Text>
        </TouchableOpacity>
      </View>
      <View>
        <TouchableOpacity style={mascara.card}>
          <Image source={require('./img/mulher2.jpg')} style={mascara.icon} />
          <Text style={mascara.text}>SERVIÇOS</Text>
        </TouchableOpacity>
      </View>
      <View>
        <TouchableOpacity style={mascara.card}>
          <Image source={require('./img/cartao.jpg')} style={mascara.icon} />
          <Text style={mascara.text}>PREÇOS</Text>
        </TouchableOpacity>
      </View>
      <View>
        <TouchableOpacity style={mascara.card}>
          <Image source={require('./img/ansb.jpg')} style={mascara.icon} />
          <Text style={mascara.text}>PROMOÇÕES</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}


