import { Conta } from "./Conta";

export class ContaPoupanca extends Conta {

    private _aniversario!: number;

    constructor() {super();  }
        


    public get aniversario(): number {
        return this._aniversario;
    }

    public set aniversario(aniversario: number) {
        this._aniversario = aniversario;
    }

    public criarContaPoupanca(numero: number, agencia: number, tipo: number, titular: string, saldo: number, aniversario: number): void {
        super.criarConta(numero, agencia, tipo, titular, saldo);
        this._aniversario = aniversario;
    }


    public visualizar(): void {
        super.visualizar();
        console.log("Aniversário: " + this.aniversario);
    }

}