export abstract class Conta {

    private _numero!: number;
    private _agencia!: number;
    private _tipo!: number;
    private _titular!: string;
    private _saldo!: number;

    //constructor(numero: number, agencia: number, tipo: number, titular: string, saldo: number) {
        //this._numero = numero;
        //this._agencia = agencia;
        //this._tipo = tipo;
        //this._titular = titular;
       // this._saldo = saldo;
    //}

        constructor() {
            
        }
        public get numero(): number {
            return this._numero;
        }

        public get agencia(): number {
            return this._agencia;
        }

        public get tipo(): number {
            return this._tipo;
        }

        public get titular(): string {
            return this._titular;
        }

        public get saldo(): number {
            return this._saldo;
        }

        public set numero(numero: number) {
            this._numero = numero;
        }

        public set agencia(agencia: number) {
            this._agencia = agencia;
        }

        public set tipo(tipo: number) {
            this._tipo = tipo;
        }

        public set titular(titular: string) {
            this._titular = titular;
        }

        public set saldo(saldo: number) {
            this._saldo = saldo;
        }

        public criarConta(numero: number, agencia: number, tipo: number, titular: string, saldo: number): void {
            this._numero = numero;
            this._agencia = agencia;
            this._tipo = tipo;
            this._titular = titular;
            this._saldo = saldo;

            if (tipo === 1) {
                console.log("Conta Corrente criada com sucesso.");
            } else if (tipo === 2) {
                console.log("Conta Poupança criada com sucesso.");
            } else {
                console.log("Insira um tipo de conta válido (1 para Corrente, 2 para Poupança).");
            }
        }


        public sacar(valor: number): boolean {
            console.log("\nValor solicitado para saque: R$ " + valor.toFixed(2));
            if (this._saldo > valor) {
                this._saldo -= valor
                console.log("\nSaque realizado com sucesso.");
                console.log("Saldo atual: R$ " + this._saldo.toFixed(2));
                return true;
            } else {
                console.log("\nSaldo insuficiente para saque.");
                console.log("Saldo atual: R$ " + this._saldo.toFixed(2));
                return false;
            }
        }

        public depositar(valor: number): void {
            console.log("\nValor solicitado para depósito: R$ " + valor.toFixed(2));
            this._saldo += valor;
            console.log("\nDepósito realizado com sucesso.");
            console.log("Saldo atual: R$ " + this._saldo.toFixed(2));
            }
        

        public visualizar(): void {

            let tipoConta: string = " ";
            switch (this._tipo) {
                case 1:
                    tipoConta = "Conta Corrente";
                    break;
                case 2:
                    tipoConta = "Conta Poupança";
                    break;
                default:
                    tipoConta = "Tipo de conta desconhecido";
            }

            console.log("\n\n********************************************************");
            console.log("Dados da Conta:");
            console.log("********************************************************");
            console.log(`Agência: ${this._agencia}`);
            console.log(`Número: ${this._numero}`);
            console.log(`Tipo: ${tipoConta}`);
            console.log(`Titular: ${this._titular}`);
            console.log(`Saldo: R$ ${this._saldo.toFixed(2)}`);
        }

    }