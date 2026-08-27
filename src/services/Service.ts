import axios from "axios";

// URL da API
export const api = axios.create({
  baseURL: "https://lojagames-moom.onrender.com"
});

// Função Cadastrar Usuario
export const cadastrarUsuario = async (url: string, dados: Object, setDados: Function) => {
  const resposta = await api.post(url, dados);
  setDados(resposta.data);
};

// Função Login Usuario
export const login = async (url: string, dados: Object, setDados: Function) => {
  const resposta = await api.post(url, dados);
  setDados(resposta.data);
};

//CRUD

// Função Buscar (GET)
export const buscar = async (url: string, setDados: Function, header: Object) => {
  const resposta = await api.get(url, header);
  setDados(resposta.data);
};

// Função Cadastrar (POST)
export const cadastrar = async (url: string, dados: Object, setDados: Function, header: Object) => {
  const resposta = await api.post(url, dados, header);
  setDados(resposta.data);
};

// Função Atualizar (PUT)
export const atualizar = async (url: string, dados: Object, setDados: Function, header: Object) => {
  const resposta = await api.put(url, dados, header);
  setDados(resposta.data);
};

// Função Deletar (DELETE)
export const deletar = async (url: string, header: Object) => {
  await api.delete(url, header);
};