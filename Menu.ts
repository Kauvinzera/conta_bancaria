import * as readline from 'readline-sync';
import { colors } from './src/util/Colors';
import { Conta } from './src/model/Conta';

export function main() {
    let opcao: number;
    const contas: Conta[] = [];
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
        const conta = new Conta();
        conta.numero = readline.questionInt("Digite o número da conta: ");
        conta.agencia = readline.questionInt("Digite o número da agência: ");
        conta.tipo = readline.questionInt("Digite o tipo da conta (1 - Corrente, 2 - Poupança): ");
        conta.titular = readline.question("Digite o nome do titular: ");
        conta.saldo = readline.questionFloat("Digite o saldo inicial: ");
        contas.push(conta);
            keyPress();
            break;
        case 2:
            console.log(colors.fg.cyanstrong,
                "\n\nListar todas as Contas\n\n", colors.reset);
            for (const conta of contas) {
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
                "\n\nSaque\n\n", colors.reset);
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