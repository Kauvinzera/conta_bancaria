import { Conta } from "../model/Conta";
import { ContaRepository } from "../repository/ContaRepository";
import { colors } from "../util/Colors";

//Armazeno os dados e implemento as regras de negócio para manipulação das contas
export class ContaController implements ContaRepository {
    private listaContas: Array<Conta> = new Array<Conta>();
    numero: number = 1;
 
    public procurarPorNumero(numero: number): void {
        let buscaConta = this.buscarNoArray(numero);
        if (buscaConta != null) {
            console.log(colors.fg.green, "\nConta encontrada com o numero: " + numero, colors.reset);
            buscaConta.visualizar();
        } else {
            console.log(colors.fg.red, "\nConta nao encontrada com o numero: " + numero, colors.reset);
        }

}

    public listarTodas(): void{
        for(let contas of this.listaContas){
            contas.visualizar();
        }
    }
    public cadastrar(conta: Conta): void{
        conta.criarConta(this.numero, conta.agencia, conta.tipo, conta.titular, conta.saldo);
        this.listaContas.push(conta);
        console.log(colors.fg.green, "\nConta cadastrada com sucesso. Numero da conta: " + this.numero, colors.reset);
        this.numero++;
    }
    public atualizar(conta: Conta): void{
       let buscarConta = this.buscarNoArray(conta.numero);
         if(buscarConta != null){
            this.listaContas[this.listaContas.indexOf(buscarConta)] = conta;
            console.log(colors.fg.green, "\nConta com numero " + conta.numero + " atualizada com sucesso. ", colors.reset);

         } else {
            console.log(colors.fg.red, "\nConta com numero " + conta.numero + " nao encontrada. ", colors.reset);
         }

    }
    public deletar(numero: number): void{
        let buscarConta = this.buscarNoArray(numero);
        if (buscarConta != null) {
            this.listaContas.splice(this.listaContas.indexOf(buscarConta), 1); // pego o indice da conta encontrada e removo apenas a encontrada do array
            console.log(colors.fg.green, "\nConta com numero " + numero + " deletada com sucesso. ", colors.reset);
        } else {
            console.log(colors.fg.red, "\nConta com numero " + numero + " nao encontrada. ", colors.reset);
        }


    }

    public sacar(numero: number, valor: number): void{
        let buscarConta = this.buscarNoArray(numero);
        if (buscarConta != null) {
            if (buscarConta.sacar(valor) == true) {
                console.log(colors.fg.green, "\nSaque de R$ " + valor.toFixed(2) + " realizado com sucesso na conta numero " + numero, colors.reset);
                console.log(colors.fg.green, "\nSaldo atual da conta numero " + numero + ": R$ " + buscarConta.saldo.toFixed(2), colors.reset);
            } else {
                console.log(colors.fg.red, "\nSaque de R$ " + valor.toFixed(2) + " nao realizado por saldo insuficiente na conta numero " + numero, colors.reset);
            } 
        
    } else {
                console.log(colors.fg.red, "\nSaque de R$ " + valor.toFixed(2) + " nao realizado porque a conta numero " + numero + " nao foi encontrada", colors.reset);
            }
    

}
    public depositar(numero: number, valor: number): void{
        let buscarConta = this.buscarNoArray(numero);
        if (buscarConta != null) {
            buscarConta.depositar(valor);
            console.log(colors.fg.green, "\nDeposito de R$ " + valor.toFixed(2) + " realizado com sucesso na conta numero " + numero, colors.reset);
            console.log(colors.fg.green, "\nSaldo atual da conta numero " + numero + ": R$ " + buscarConta.saldo.toFixed(2), colors.reset);
        } else {
            console.log(colors.fg.red, "\nDeposito de R$ " + valor.toFixed(2) + " não realizado porque a conta número " + numero + " não foi encontrada", colors.reset);
        }
        
    }
    public transferir(origem: number, destino: number, valor: number): void{
        let buscarContaOrigem = this.buscarNoArray(origem);
        let buscarContaDestino = this.buscarNoArray(destino);
        if (buscarContaOrigem != null && buscarContaDestino != null) {
            if (buscarContaOrigem.sacar(valor) == true) {
                buscarContaDestino.depositar(valor);
                console.log(colors.fg.green, "\n Trasferencia de R$ " + valor.toFixed(2) + " realizada com sucesso!", colors.reset);
                console.log(colors.fg.green, "\nSaldo atual da conta numero " + origem + ": R$ " + buscarContaOrigem.saldo.toFixed(2), colors.reset);
                console.log(colors.fg.green, "\nSaldo atual da conta numero " + destino + ": R$ " + buscarContaDestino.saldo.toFixed(2), colors.reset);
            } else {
                console.log(colors.fg.red, "\nTransferencia de R$ " + valor.toFixed(2) + "nao realizada por saldo insuficiente na conta numero")
                console.log(colors.fg.red, "\nSaldo atual da conta numero " + origem + ": R$ " + buscarContaOrigem.saldo.toFixed(2), colors.reset);
                
            }

        } else if (buscarContaOrigem == null && buscarContaDestino != null) {
            console.log(colors.fg.red, "\nTransferencia de R$ " + valor.toFixed(2) + " nao realizada porque a conta numero " + origem + " nao foi encontrada", colors.reset);
        } else if (buscarContaDestino == null && buscarContaOrigem != null) {
            console.log(colors.fg.red, "\nTransferencia de R$ " + valor.toFixed(2) + " nao realizada porque a conta numero " + destino + " nao foi encontrada", colors.reset);
        } else {
            console.log(colors.fg.red, "\nTransferencia de R$ " + valor.toFixed(2) + " nao realizada porque as contas numero " + origem + " e numero " + destino + " nao foram encontradas", colors.reset);
        }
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