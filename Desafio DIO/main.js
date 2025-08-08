/*## Objetivo

Crie uma variável para armazenar o nome e a quantidade de experiência (XP) de um herói, 
depois utilize uma estrutura de decisão para apresentar alguma das mensagens abaixo:

Se XP for menor do que 1.000 = Ferro
Se XP for entre 1.001 e 2.000 = Bronze
Se XP for entre 2.001 e 5.000 = Prata
Se XP for entre 5.001 e 7.000 = Ouro
Se XP for entre 7.001 e 8.000 = Platina
Se XP for entre 8.001 e 9.000 = Ascendente
Se XP for entre 9.001 e 10.000= Imortal
Se XP for maior ou igual a 10.001 = Radiante

## Saída

Ao final deve se exibir uma mensagem:
"O Herói de nome **{nome}** está no nível de **{nivel}**"*/
                // 0       1           2       3        4            5             6        7
const niveis = ["Ferro", 'Bronze' , 'Prata', 'Ouro', 'Platina', 'Ascendente', 'Imortal', 'Radiante']
const Herói = "Digital Inovation One"
let TotalDExp = 1001

    if( TotalDExp < 1000){
        console.log("O Herói de nome ", Herói, "está no nível de",TotalDExp)
    }else if(TotalDExp === 1000){
        console.log("O Herói de nome ", Herói, "está no nível de",niveis[0])
    }else if(TotalDExp >= 1001 && TotalDExp <=2000){
        console.log("O Herói de nome ", Herói, "está no nível de",niveis[1])
    }else if(TotalDExp >= 2001 && TotalDExp <= 5000){
        console.log("O Herói de nome ", Herói, "está no nível de",niveis[2])
    }else if(TotalDExp >=5001 && TotalDExp <=7000 ){
        console.log("O Herói de nome ", Herói, "está no nível de",niveis[3])
    }else if(TotalDExp >=7001 && TotalDExp <=8000 ){
        console.log("O Herói de nome ", Herói, "está no nível de",niveis[4])
    }else if(TotalDExp >=8001 && TotalDExp <=9000 ){
        console.log("O Herói de nome ", Herói, "está no nível de",niveis[5])
    }else if(TotalDExp >=9001 && TotalDExp <=10000 ){
        console.log("O Herói de nome ", Herói, "está no nível de",niveis[6])
    }else{
        onsole.log("O Herói de nome ", Herói, "está no nível de",niveis[7]," Se é o bichão mesmo hein")
    }


console.log("Desafio DIO concluido")