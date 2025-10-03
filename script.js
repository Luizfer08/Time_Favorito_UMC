var escolha = parseInt(prompt(`Escolha seu Time
    1 - Timão
    2 - Bambi
    3 - Porco
    4 - Peixe
    5 - Galo
    6 - Leão`))

switch (escolha) {
    case 1:
        document.write("Seu time é: Timão")
        break;
    case 2:
        document.write("Seu time é: Bambi")
        break;
    case 3:
        document.write("Seu time é: Porco")
        break;
    case 4:
        document.write("Seu time é: Peixe")
        break;
    case 5:
        document.write("Seu time é: Galo")
        break;
    case 6:
        document.write("Seu time é: Leão")
        break;
    default:
        document.write("Opção inválida escolha de 1 a 6 !")
}