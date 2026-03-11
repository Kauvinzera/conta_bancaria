import { Conta } from "./Conta";

export class ContaCorrente extends Conta {

    private _limite!: number;

    constructor() {
        super();
    }

    public get limite(): number {
        return this._limite;
    }

    public set limite(limite: number) {
        this._limite = limite;
    }

    public criarContaCorrente(numero: number, agencia: number, tipo: number, titular: string, saldo: number, limite: number): void {
        super.criarConta(numero, agencia, tipo, titular, saldo);
        this._limite = limite;
    }

    public sacar(valor: number): boolean {
            console.log("\nValor solicitado para saque: R$ " + valor.toFixed(2));
        if ((this.saldo + this.limite) < valor) {
            console.log("\nSaldo insuficiente para saque.");
            return false;
        } 
        this.saldo -= valor;
        console.log("\nSaque realizado com sucesso.");
        console.log("Saldo atual: R$ " + this.saldo.toFixed(2));
        return true;

    }

    public visualizar(): void {
        super.visualizar();
        console.log("Limite: R$ " + this.limite.toFixed(2));
    }

}