function celsiusParaFahrenheit(temperatura){ //Função que converte celsius para fahrenheit.
    const fahrenheit = (temperatura * 1.8) + 32;
    return fahrenheit;
}

function fahrenheitParaCelsius(temperatura){ //Função que converte fahrenheit para celsius.
    const celsius = (temperatura - 32) * 5/9;
    return celsius;
}

function validarTemperatura(temperatura){ //Função que valida a temperatura inputada pelo usuário.
    const regex = /^\s*-?\d+(?:[.,]\d+)?\s*$/;
    const testeRegex = regex.test(temperatura);

    if(testeRegex){
        temperatura = temperatura.replace(',','.');
        temperatura = Number(temperatura);
        return temperatura;
    }else{
        alert("Insira apenas valores numéricos!");
        return;
    }

}

function validarTipoConversao(tipoConversao){ //Função que valida o tipo de escala escolhido pelo usuário.
    const regex = /^[CcFf]$/;
    const testeRegex = regex.test(tipoConversao);
    
    if(testeRegex){
        return tipoConversao;
    }else{
        alert("Valor inserido no tipo de conversão é inválido!");
        return;
    }
}

function definirEscala(temperatura, tipoConversao){ //Função que define a escala de acordo com o input de tipo escolhido pelo usuário.
    if(tipoConversao === 'C' || tipoConversao === 'c'){
        return fahrenheitParaCelsius(temperatura);
    }else{
        return celsiusParaFahrenheit(temperatura);
    }
}

function exibirResultado(temperatura, escalaEscolhida, tipoConversao){ //Função que faz a exibição correta do resultado dependendo da escolha de escala.
    if(tipoConversao === 'C' || tipoConversao === 'c'){
        alert(`A conversão da temperatura em ${temperatura} °F  para Celsius é: ${escalaEscolhida.toFixed(2)} °C`);
    }else{
        alert(`A conversão da temperatura em ${temperatura} °C  para Fahrenheit é: ${escalaEscolhida.toFixed(2)} °F`);
    }
}

function conversorTemperatura(){ //Função principal da aplicação.
    let temperatura = prompt("Insira a temperatura desejada:");
    let tipoConversao = prompt("Qual conversão quer fazer? (C) - Fahrenheit para Celsius OU (F) - Celsius para Fahrenheit.");

    temperatura = validarTemperatura(temperatura);
    tipoConversao = validarTipoConversao(tipoConversao);
    
    if(typeof(temperatura) === 'number' && tipoConversao){
        const escalaEscolhida = definirEscala(temperatura, tipoConversao);
        const resultadoConversao = exibirResultado(temperatura, escalaEscolhida, tipoConversao);
    }
}

conversorTemperatura();  //Chamada da função que ativa toda a aplicação.