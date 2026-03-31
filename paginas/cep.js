import React, { useState } from "react";
import axios from "axios";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import Container from "../componentes/container";

export default function Cep({ navigation }) {

  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState("");


  async function Buscar() {

    const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
    setEndereco(response.data)
    
  }

  return (
    <Container>
      <View style={styles.box}>

        <Text style={styles.titulo}>Buscar CEP</Text>
        <Text style={styles.subtitulo}>Preencha o CEP</Text>

        <TextInput
          style={styles.input}
          placeholder="CEP"
          placeholderTextColor="#999"
          value={cep}
          onChangeText={setCep}
        />

        <TextInput
          style={styles.input}
          placeholder="RUA"
          placeholderTextColor="#999"
          value={endereco.logradouro}
          
        />

        
        <TextInput
          style={styles.input}
          placeholder="Bairro"
          placeholderTextColor="#999"
         value={endereco.bairro}
          
        />
        <TextInput
          style={styles.input}
          placeholder="Cidade"
          placeholderTextColor="#999"
          value={endereco.localidade}
          
        />
        <TextInput
          style={styles.input}
          placeholder="Estado"
          placeholderTextColor="#999"
          value={endereco.estado}
          
        />

        {/* BOTÃO CADASTRAR */}
        <TouchableOpacity style={styles.botao} onPress={Buscar}>
          <Text style={styles.textoBotao}>Buscar</Text>
        </TouchableOpacity>

        {/* VOLTAR PRO LOGIN */}
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.link}>
            Já tem conta? <Text style={styles.linkDestaque}>Entrar</Text>
          </Text>
        </TouchableOpacity>

      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  box: {
    width: "85%",
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 15,
    elevation: 5,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 14,
    color: "#666",
    marginBottom: 25,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#f5f5f5",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  botao: {
    backgroundColor: "#6c4d64",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    elevation: 3,
  },
  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  link: {
    textAlign: "center",
    marginTop: 15,
    color: "#666",
  },
  linkDestaque: {
    color: "#825177",
    fontWeight: "bold",
  },
});