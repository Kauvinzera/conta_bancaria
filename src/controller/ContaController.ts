import { Conta } from "../model/Conta";
import { ContaRepository } from "../repository/ContaRepository";
import { colors } from "../util/Colors";

//Armazeno os dados e implemento as regras de negócio para manipulação das contas
export class ContaController implements ContaRepository {
    private listaContas: Array<Conta> = new Array<Conta>();
    numero: number = 1;
 
    procurarPorNumero(numero: number): void {
        let buscaConta = this.buscarNoArray(numero);
        if (buscaConta != null) {
            console.log(colors.fg.green, "\nConta encontrada com o número: " + numero, colors.reset);
            buscaConta.visualizar();
        } else {
            console.log(colors.fg.red, "\nConta não encontrada com o número: " + numero, colors.reset);
        }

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
    atualizar(conta: Conta): void{
       let buscarConta = this.buscarNoArray(conta.numero);
         if(buscarConta != null){
            this.listaContas[this.listaContas.indexOf(buscarConta)] = conta;
            console.log(colors.fg.green, "\nConta com numero " + conta.numero + " atualizada com sucesso. ", colors.reset);

         } else {
            console.log(colors.fg.red, "\nConta com numero " + conta.numero + " não encontrada. ", colors.reset);
         }

    }
    deletar(numero: number): void{
        let buscarConta = this.buscarNoArray(numero);
        if (buscarConta != null) {
            this.listaContas.splice(this.listaContas.indexOf(buscarConta), 1); // pego o indice da conta encontrada e removo apenas a encontrada do array
            console.log(colors.fg.green, "\nConta com numero " + numero + " deletada com sucesso. ", colors.reset);
        } else {
            console.log(colors.fg.red, "\nConta com numero " + numero + " não encontrada. ", colors.reset);
        }


    }

    sacar(numero: number, valor: number): void{
        
    }
    depositar(numero: number, valor: number): void{
        
    }
    transferir(origem: number, destino: number, valor: number): void{
        
    }
    
// metodos auxiliares

public buscarNoArray(numero: number): Conta | null { // entra com numero da conta e retorna a conta ou null
    for (let conta of this.listaContas) {
        if (conta.numero === numero) {
            return conta;
        }
    }
    return null;
}
}