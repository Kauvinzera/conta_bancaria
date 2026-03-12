import { Conta } from "../model/Conta";

//Assinatura de contrato para implementação do repositório de contas
//Métodos para CRUD e movimentação financeira
//Serão implementados posteriormente para persistência de dados em arquivo ou banco de dados

export interface ContaRepository {  


    //CRUD - Create, Read, Update, Delete conta
    procurarPorNumero(numero: number): void;
    listarTodas(): void;
    cadastrar(conta: Conta): void;
    atualizar(numero: Conta): void;
    deletar(numero: number): void;

    //Métodos para movimentação financeira
    sacar(numero: number, valor: number): void;
    depositar(numero: number, valor: number): void;
    transferir(origem: number, destino: number, valor: number): void;

}