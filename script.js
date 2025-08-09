// script.js

// -- Selecionando os elementos do HTML --
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const weatherResult = document.getElementById('weather-result');

// -- Chave da API do OpenWeatherMap --
// !!! SUBSTITUA 'SUA_CHAVE_API_AQUI' PELA SUA CHAVE REAL !!!
const apiKey = 'e58db4bf35e44303e1e69c4a85f1bca4';

// -- Função para buscar os dados do tempo --
const getWeatherData = async (city) => {
    // Monta a URL da API com a cidade, sua chave, e parâmetros extras
    // units=metric -> para ter a temperatura em Celsius
    // lang=pt_br -> para ter a descrição em português
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=pt_br`;
    try {
        const response = await fetch(apiUrl);

        // Se a resposta não for 'ok' (ex: erro 404, cidade não encontrada), joga um erro
        if (!response.ok) {
            throw new Error('Cidade não encontrada. Verifique o nome e tente novamente.');
        }

        const data = await response.json();
        return data;

    } catch (error) {
        // Exibe o erro na tela para o usuário
        weatherResult.innerHTML = `<p class="error">${error.message}</p>`;
        return null; // Retorna nulo para indicar que houve um erro
    }
};

// -- Função para exibir os dados do tempo na página --
const displayWeather = (data) => {
    if (!data) return; // Se não houver dados, não faz nada

    const { name } = data; // Nome da cidade
    const { temp } = data.main; // Temperatura
    const { description, icon } = data.weather[0]; // Descrição e ícone do tempo

    // Cria o HTML que será inserido na página
    const weatherHTML = `
        <h2>${name}</h2>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="Ícone do tempo para ${description}">
        <p class="temperature">${Math.round(temp)}°C</p>
        <p class="description">${description}</p>
    `;

    // Insere o HTML gerado dentro da div de resultados
    weatherResult.innerHTML = weatherHTML;
};


// -- Adicionando o evento de clique ao botão --
searchBtn.addEventListener('click', async () => {
    const city = cityInput.value; // Pega o valor digitado no campo de texto

    // Verifica se o usuário digitou algo
    if (city) {
        weatherResult.innerHTML = `<p>Buscando...</p>`; // Mensagem de carregamento
        const weatherData = await getWeatherData(city);
        displayWeather(weatherData);
    } else {
        alert('Por favor, digite o nome de uma cidade.');
    }
});

// Permite que o usuário aperte "Enter" no campo de texto para buscar
cityInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        searchBtn.click();
    }
});