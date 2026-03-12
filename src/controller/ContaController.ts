import { Conta } from "../model/Conta";
import { ContaRepository } from "../repository/ContaRepository";
import { colors } from "../util/Colors";

//Armazeno os dados e implemento as regras de negócio para manipulação das contas
export class ContaController implements ContaRepository {
    private listaContas: Array<Conta> = new Array<Conta>();
    numero: number = 1;
 
    procurarPorNumero(numero: number): void {

    }
    listarTodas(): void{
        for(let contas of this.listaContas){
            contas.visualizar();
        }
    }
    cadastrar(conta: Conta): void{
        conta.criarConta(this.numero, conta.agencia, conta.tipo, conta.titular, conta.saldo);
        this.listaContas.push(conta);
        console.log(colors.fg.green, "\nConta cadastrada com sucesso. Número da conta: " + this.numero, colors.reset);
        this.numero++;
    }
    atualizar(numero: Conta): void{
        
    }
    deletar(numero: number): void{
        
    }

    sacar(numero: number, valor: number): void{
        
    }
    depositar(numero: number, valor: number): void{
        
    }
    transferir(origem: number, destino: number, valor: number): void{
        
    }
    

}