import React from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();


// =======================
// TELA LOGIN (INICIAL)
// =======================
function LoginScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>LOGIN</Text>

      <TextInput placeholder="Usuário" style={styles.input} />
      <TextInput placeholder="Senha" secureTextEntry style={styles.input} />

      <Button title="Entrar" onPress={() => navigation.navigate('Lista')} />
      <Button title="Ir para Cadastro de Usuário" onPress={() => navigation.navigate('CadastroUsuario')} />
    </View>
  );
}


// =======================
// LISTA DE CONTATOS
// =======================
function ListaScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>LISTA DE CONTATOS</Text>

      <Text>Marcos Andrade - 81 988553424</Text>
      <Text>Patrícia Tavares - 81 998765332</Text>
      <Text>Rodrigo Antunes - 81 987765525</Text>

      <Button title="Ir para Cadastro de Contato" onPress={() => navigation.navigate('CadastroContato')} />
      <Button title="Ir para Alteração/Exclusão" onPress={() => navigation.navigate('AlteracaoContato')} />
      <Button title="Voltar para Tela Inicial" onPress={() => navigation.navigate('Login')} />
    </ScrollView>
  );
}


// =======================
// CADASTRO DE USUÁRIO
// =======================
function CadastroUsuarioScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>CADASTRO DE USUÁRIO</Text>

      <TextInput placeholder="Nome" style={styles.input} />
      <TextInput placeholder="CPF" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Senha" secureTextEntry style={styles.input} />

      <Button title="Salvar" onPress={() => alert('Usuário salvo!')} />
      <Button title="Ir para Lista de Contatos" onPress={() => navigation.navigate('Lista')} />
      <Button title="Voltar para Tela Inicial" onPress={() => navigation.navigate('Login')} />
    </ScrollView>
  );
}


// =======================
// CADASTRO DE CONTATO
// =======================
function CadastroContatoScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>CADASTRO DE CONTATO</Text>

      <TextInput placeholder="Nome" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Telefone" style={styles.input} />

      <Button title="Salvar" onPress={() => alert('Contato salvo!')} />
      <Button title="Ir para Alteração/Exclusão" onPress={() => navigation.navigate('AlteracaoContato')} />
      <Button title="Voltar para Tela Inicial" onPress={() => navigation.navigate('Login')} />
    </ScrollView>
  );
}


// =======================
// ALTERAÇÃO / EXCLUSÃO
// =======================
function AlteracaoContatoScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>ALTERAÇÃO / EXCLUSÃO</Text>

      <TextInput placeholder="Nome" style={styles.input} />
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Telefone" style={styles.input} />

      <Button title="Alterar" onPress={() => alert('Contato alterado!')} />
      <Button title="Excluir" onPress={() => alert('Contato excluído!')} />
      <Button title="Ir para Lista de Contatos" onPress={() => navigation.navigate('Lista')} />
      <Button title="Voltar para Tela Inicial" onPress={() => navigation.navigate('Login')} />
    </ScrollView>
  );
}


// =======================
// APP PRINCIPAL
// =======================
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Lista" component={ListaScreen} />
        <Stack.Screen name="CadastroUsuario" component={CadastroUsuarioScreen} />
        <Stack.Screen name="CadastroContato" component={CadastroContatoScreen} />
        <Stack.Screen name="AlteracaoContato" component={AlteracaoContatoScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


// =======================
// ESTILOS
// =======================
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
