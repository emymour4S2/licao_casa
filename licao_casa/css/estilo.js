import { StyleSheet } from 'react-native';

const mascara = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'pink',
    padding: 16,
    alignItems: 'center',
  },

  // Logo
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF007F',
  },

  // Botões grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
  },
  card: {
    width: 120,
    height: 120,
    backgroundColor: '#ff6f91',
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    elevation: 5,
  },
  icon: {
    width: 50,
    height: 50,
    marginBottom: 8,
    borderRadius: 25,
  },
  text: {
    fontSize: 14,
    color: '#A94064',
    fontWeight: 'bold',
  },
});

export default mascara;

