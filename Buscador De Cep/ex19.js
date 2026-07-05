const cep = document.getElementById('cep');
const buscar  = document.getElementById('buscar');
const resultado = document.getElementById('resultado');


buscar.addEventListener('click', () => {
    const valor = cep.value
    console.log(valor);
    fetch(`https://viacep.com.br/ws/${valor}/json/`)
    .then(response => response.json())
    .then(data => {
        if (data.erro) {    
            resultado.innerHTML = ` <p>CEP NAO ENCONTRADO</p>`
        } else {
            resultado.style.display = 'block';
            resultado.innerHTML = `
    <p>Rua: ${data.logradouro}</p>
    <p>Bairro: ${data.bairro}</p>
    <p>Cidade: ${data.localidade}</p>
    <p>Estado: ${data.uf}</p>
    `;
        }
    })
}); 

