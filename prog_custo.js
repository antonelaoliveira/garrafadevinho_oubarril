function calcularVolCilindro(raio, altura){
    const pi = 3.14
    return pi * raio * raio * altura
}

function calcularVolBarril(alturaBarril, dMenor, dMaior){ // [(π . h) / 12] . (2.y2 + z2 ),
    const pi = 3.14
    return ((pi * alturaBarril) / 12) * (2 * dMenor * dMenor + dMaior * dMaior)

}

function valorBarril(volBarril, precoBarril){ //Vgarrafa (cm³) * preço_unitário (R$/cm³)
    return volBarril * precoBarril
}

function valorGarrafa(volCil, precoGarrafa){//Vbarril (m³) * preço_vinho_no_barril_por_m³ (
    return volCil * precoGarrafa
}


let resposta = document.getElementById('resposta')

function principal(){
    let precoGarrafa = 0.02 //cm³
    let precoBarril = 20000 //m³

    let tipo = document.getElementById('tipo').value

    let raio = Number(document.getElementById('raio').value)
    let altura =  Number(document.getElementById('altura').value)

    let alturaBarril =  Number(document.getElementById('alturaBarril').value)
    let dMenor =  Number(document.getElementById('dMenor').value)
    let dMaior =  Number(document.getElementById('dMaior').value)


    let volCil = 0
    let volBarril = 0

    let custoGarrafa = 0
    let custoBarril = 0

    resposta.innerHTML = ''

    if(tipo === 'garrafa'){
        volCil = calcularVolCilindro(raio, altura)
        custoGarrafa =  valorGarrafa(volCil, precoGarrafa)
        
        console. log(`O volume da garrafa de vinho é ${volCil.toFixed(2)}`)
            resposta.innerHTML += `O volume da garrafa de vinho é ${volCil.toFixed(2)}<br>`
        console. log(`O custo da garrafa de vinho é R$: ${custoGarrafa.toFixed(2)} cm³`)
            resposta.innerHTML += `O custo da garrafa de vinho é R$: ${custoGarrafa.toFixed(2)} cm³ <br>`

    }else if(tipo === 'barril'){
        volBarril = calcularVolBarril(alturaBarril, dMenor, dMaior)
        custoBarril =valorBarril(volBarril, precoBarril)
        console. log(`O volume do barril é ${volBarril.toFixed(2)}`)
            resposta.innerHTML += `O volume do barril é ${volBarril.toFixed(2)} <br>`
        console. log(`O custo do Barril é R$:  ${custoBarril.toFixed(2)} m³ `)
            resposta.innerHTML += `O custo do Barril é R$:  ${custoBarril.toFixed(2)} m³ <br>`
    }else{
        console.log(`Tipo inválido.Digite novamente!`)
    }

}
