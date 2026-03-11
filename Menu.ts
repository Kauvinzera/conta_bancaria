import * as readline from 'readline-sync';
import { colors } from './src/util/Colors';
import { Conta } from './src/model/Conta';
import { ContaCorrente } from './src/model/ContaCorrente';
import { ContaPoupanca } from './src/model/ContaPoupanca';

export function main() {
    let opcao: number;
    const contas = new Array<Conta>();

let conta1: Conta = new Conta();
conta1.criarConta(1,123,1,"Adriana",10000);

let conta2: ContaCorrente = new ContaCorrente();
conta2.criarContaCorrente(2,123,1,"Mariana",15000, 1000 );

let conta3: ContaPoupanca = new ContaPoupanca();
conta3.criarContaPoupanca(3,123,2,"Victor",1000, 10);

contas.push(conta1);
contas.push(conta2);
contas.push(conta3);

conta1.visualizar();
conta1.sacar(10500);
conta1.visualizar();
conta1.depositar(5000);
conta1.visualizar();

conta2.visualizar();
conta2.sacar(2000);
conta2.visualizar();
conta2.depositar(1000);
conta2.visualizar();

conta3.visualizar();
conta3.sacar(200);
conta3.visualizar();
conta3.depositar(1000);
conta3.visualizar();


    while (true) {


    console.log(colors.bg.black, colors.fg.yellow,
                "*******************************************************");
    console.log("                                                       ");
    console.log("                 BANCO DO BRAZIL COM Z                 ");
    console.log("                                                       ");
    console.log("*******************************************************");
    console.log("                                                       ");
    console.log("               1 - Criar Conta                         ");
    console.log("               2 - Listar todas as Contas              ");
    console.log("               3 - Buscar Conta por Número             ");
    console.log("               4 - Atualizar Dados da Conta            ");
    console.log("               5 - Apagar Conta                        ");        
    console.log("               6 - Sacar                               ");
    console.log("               7 - Depositar                           ");
    console.log("               8 - Transferir valores entre Contas     ");                    
    console.log("               9 - Sair                                ");
    console.log("                                                       ");
    console.log("*******************************************************");
    console.log("                                                       ",
    colors.reset);

    console.log("Entre com a opção desejada: ");
    opcao = readline.questionInt("");

    if (opcao == 9) {
        console.log(colors.fg.greenstrong,
            "\n Banco do Brasil com Z - O seu Futuro começa aqui!");
        sobre();
        console.log(colors.reset);
        break;
    }

    switch (opcao) {
        case 1:
            console.log(colors.fg.whitestrong,
                "\n\nCriar Conta\n\n", colors.reset);
                let opcao = readline.questionInt("Digite o tipo da conta (1 - Corrente, 2 - Poupança): ");
                  
                switch (opcao) {
                    case 1:
                        let contaCorrente = new ContaCorrente();
                        contaCorrente.numero = readline.questionInt("Digite o número da conta: ");
                        contaCorrente.agencia = readline.questionInt("Digite o número da agência: ");
                        contaCorrente.tipo = 1;
                        contaCorrente.titular = readline.question("Digite o nome do titular: ");
                        contaCorrente.saldo = readline.questionFloat("Digite o saldo inicial: ");
                        contaCorrente.limite = readline.questionFloat("Digite o limite de crédito: ");
                        contas.push(contaCorrente);
                        break;
                    case 2: 
                        let contaPoupanca = new ContaPoupanca();
                        contaPoupanca.numero = readline.questionInt("Digite o número da conta: ");
                        contaPoupanca.agencia = readline.questionInt("Digite o número da agência: ");
                        contaPoupanca.tipo = 2;
                        contaPoupanca.titular = readline.question("Digite o nome do titular: ");
                        contaPoupanca.saldo = readline.questionFloat("Digite o saldo inicial: ");
                        contaPoupanca.aniversario = readline.questionInt("Digite o dia do aniversário: ");
                        contas.push(contaPoupanca);
                        break;
                    default:
                        console.log(colors.fg.red,
                            "\n\nTipo de conta inválido. Por favor, escolha 1 para Corrente ou 2 para Poupança.\n\n", colors.reset);
                        break;
                }
            keyPress();
            break;
        case 2:
            console.log(colors.fg.cyanstrong,
                "\n\nListar todas as Contas\n\n", colors.reset);
            for (let conta of contas) {
                conta.visualizar();
            }
            keyPress();
            break;
        case 3:
            console.log(colors.fg.yellowstrong,
                "\n\nConsultar dados da Conta - por Número\n\n", colors.reset);
            keyPress();
            break;
        case 4:
            console.log(colors.fg.magenta,
                "\n\nAtualizar dados da Conta\n\n", colors.reset);

            keyPress();
            break;
        case 5:
            console.log(colors.fg.whitestrong,
                "\n\nApagar Conta\n\n", colors.reset);
            keyPress();
            break;
        case 6:
            console.log(colors.fg.cyanstrong,
                "\n\nSaque\n\n", colors.reset)
                
            keyPress();
            break;
        case 7:
            console.log(colors.fg.greenstrong,
                "\n\nDepósito\n\n", colors.reset);
            keyPress();
            break;
        case 8:
            console.log(colors.fg.whitestrong,
                "\n\nTransferência entre Contas\n\n", colors.reset);
            keyPress();
            break;
        default:
            console.log(colors.fg.red,
                "\n\nOpção Inválida\n\n", colors.reset);
            keyPress();
            break;
    }
}
}

export function sobre() {
    console.log("*******************************************************");
    console.log("Projeto desenvolvido por: ");
    console.log("Kauã Vinícius Sabino de Moraes - kauvini2007@gmail.com");
    console.log("https://github.com/Kauvinzera");
    console.log("*******************************************************");
}

function keyPress(): void {
    console.log(colors.reset,"");
    console.log("Pressione qualquer tecla para continuar..."); 
    readline.prompt();

}
main();