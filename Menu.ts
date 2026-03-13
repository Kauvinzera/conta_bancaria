import * as readline from 'readline-sync';
import { colors } from './src/util/Colors';
import { Conta } from './src/model/Conta';
import { ContaCorrente } from './src/model/ContaCorrente';
import { ContaPoupanca } from './src/model/ContaPoupanca';
import { ContaController } from './src/controller/ContaController';

export function main() {
    let opcao: number;
    let contas: ContaController = new ContaController();

let conta1: ContaCorrente = new ContaCorrente();
conta1.criarContaCorrente(1,123,1,"João da Silva",1000, 100);

let conta2: ContaCorrente = new ContaCorrente();
conta2.criarContaCorrente(2,124,1,"Maria da Silva",2000, 100);

let conta3: ContaPoupanca = new ContaPoupanca();
conta3.criarContaPoupanca(3,125,2,"Mariana dos Santos",4000, 12);

let conta4: ContaPoupanca = new ContaPoupanca();
conta4.criarContaPoupanca(4,125,2,"Juliana Ramos",8000, 15);

contas.cadastrar(conta1);
contas.cadastrar(conta2);
contas.cadastrar(conta3);
contas.cadastrar(conta4);

contas.listarTodas();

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
                let opcao = readline.questionInt(colors.fg.blue + "Digite o tipo da conta (1 - Corrente, 2 - Poupanca): " + colors.reset);
                  
                switch (opcao) {
                    case 1:
                        let contaCorrente = new ContaCorrente();
                        contaCorrente.agencia = readline.questionInt("Digite o numero da agencia: ");
                        contaCorrente.tipo = 1;
                        contaCorrente.titular = readline.question("Digite o nome do titular: ");
                        contaCorrente.saldo = readline.questionFloat("Digite o saldo inicial: ");
                        contaCorrente.limite = readline.questionFloat("Digite o limite de credito: ");
                        contas.cadastrar(contaCorrente);
                        break;
                    case 2: 
                        let contaPoupanca = new ContaPoupanca();
                        contaPoupanca.agencia = readline.questionInt("Digite o numero da agencia: ");
                        contaPoupanca.tipo = 2;
                        contaPoupanca.titular = readline.question("Digite o nome do titular: ");
                        contaPoupanca.saldo = readline.questionFloat("Digite o saldo inicial: ");
                        contaPoupanca.aniversario = readline.questionInt("Digite o dia do aniversario: ");
                        contas.cadastrar(contaPoupanca);
                        break;
                    default:
                        console.log(colors.fg.red,
                            "\n\nTipo de conta invalido. Por favor, escolha 1 para Corrente ou 2 para Poupanca.\n\n", colors.reset);
                        break;
                }
            keyPress();
            break;
        case 2:
            console.log(colors.fg.cyanstrong,
                "\n\nListar todas as Contas\n\n", colors.reset);
            contas.listarTodas();
            keyPress();
            break;
        case 3:
            console.log(colors.fg.yellowstrong,
                "\n\nConsultar dados da Conta - por Numero\n\n", colors.reset);
                console.log(" ");
                let numeroConta = readline.questionInt("Digite o numero da conta que deseja consultar: ");
                contas.procurarPorNumero(numeroConta)
            keyPress();
            break;
        case 4:
            console.log(colors.fg.magenta,
                "\n\nAtualizar dados da Conta\n\n", colors.reset);
                console.log(" ");
                let numeroContaUp = readline.questionInt("Digite o numero da conta:");
                let conta = contas.buscarNoArray(numeroContaUp);

                if (conta != null) {
                    if (conta instanceof ContaCorrente) {
                        console.log(colors.fg.blue, "\nAtualizando conta corrente com numero: " + numeroContaUp, colors.reset);
                        conta.agencia = readline.questionInt("Digite o numero da agencia: ");
                        conta.tipo = 1;
                        conta.titular = readline.question("Digite o nome do titular: ");
                        conta.saldo = readline.questionFloat("Digite o saldo inicial: ");
                        conta.limite = readline.questionFloat("Digite o limite de credito: ");
                        contas.atualizar(conta);
                    }
                    if (conta instanceof ContaPoupanca) {
                        console.log(colors.fg.blue, "\nAtualizando conta poupança com numero: " + numeroContaUp, colors.reset);
                        conta.agencia = readline.questionInt("Digite o numero da agencia: ");
                        conta.tipo = 2;
                        conta.titular = readline.question("Digite o nome do titular: ");
                        conta.saldo = readline.questionFloat("Digite o saldo inicial: ");
                        conta.aniversario = readline.questionInt("Digite o dia do aniversario: ");
                        contas.atualizar(conta);
                    }
                } else {
                    console.log(colors.fg.red,
                        "\n\nConta nao encontrada.\n\n", colors.reset);
                }

            keyPress();
            break;
        case 5:
            console.log(colors.fg.whitestrong,
                "\n\nApagar Conta\n\n", colors.reset);

                console.log(" ");
                let numeroContaDel = readline.questionInt("Digite o numero da conta que deseja apagar: "); 
                contas.deletar(numeroContaDel);

            keyPress();
            break;
        case 6:
            console.log(colors.fg.cyanstrong,
                "\n\nSaque\n\n", colors.reset)

                let numeroContaSaque = readline.questionInt("Digite o numero da conta para realizar o saque: ");
                let valorSaque = readline.questionFloat("Digite o valor do saque: ");

                contas.sacar(numeroContaSaque, valorSaque);

            keyPress();
            break;
        case 7:
            console.log(colors.fg.greenstrong,
                "\n\nDeposito\n\n", colors.reset);

                let numeroContaDep = readline.questionInt("Digite o numero da conta para realizar o deposito: ");
                let valorDep = readline.questionFloat("Digite o valor do deposito: ");

                contas.depositar(numeroContaDep, valorDep);

            keyPress();
            break;
        case 8:
            console.log(colors.fg.whitestrong,
                "\n\nTransferencia entre Contas\n\n", colors.reset);

                let numeroContaOrigem = readline.questionInt("Digite o numero da conta de origem: ");
                let numeroContaDestino = readline.questionInt("Digite o numero da conta de destino: ");
                let valorTransf = readline.questionFloat("Digite o valor em R$ a ser transferido: ");

                contas.transferir(numeroContaOrigem, numeroContaDestino, valorTransf);

            keyPress();
            break;
        default:
            console.log(colors.fg.red,
                "\n\nOpção Invalida\n\n", colors.reset);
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