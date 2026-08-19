// Selecionando os elementos da nossa tela (o botão e a área da foto)
const btnBuscar = document.getElementById('btn-buscar');
const areaGato = document.getElementById('area-gato');

// A URL da API pública de gatinhos
const urlApiGatos = 'https://api.thecatapi.com/v1/images/search';

// Função assíncrona que vai lá na internet buscar o gato
async function buscarGatinho() {
    try {
        // Muda o texto do botão enquanto carrega
        btnBuscar.innerText = "Buscando...";
        btnBuscar.disabled = true;

        // O comando 'fetch' faz a requisição GET para a API pública
        const resposta = await fetch(urlApiGatos);
        const dados = await resposta.json(); // Transforma a resposta em um formato que o JavaScript entende (JSON)
        
        // A API sempre retorna uma lista, então pegamos o primeiro item da lista: posição [0]
        const gato = dados[0]; 

        // Injeta a foto do gato e o ID dele dentro da tela usando um Card do Bootstrap
        areaGato.innerHTML = `
            <div class="col-md-6 mt-4">
                <div class="card shadow">
                    <img src="${gato.url}" class="card-img-top" alt="Gatinho fofo" style="max-height: 400px; object-fit: cover;">
                    <div class="card-body text-center">
                        <p class="text-muted">ID original: ${gato.id}</p>
                        
                        <!-- No próximo passo vamos fazer ESSE botão salvar no seu Spring Boot! -->
                        <button class="btn btn-primary w-100" onclick="salvarGatoNoBanco('${gato.id}', '${gato.url}')">
                            ❤️ Salvar no meu CatBook
                        </button>
                    </div>
                </div>
            </div>
        `;

    } catch (erro) {
        console.error("Erro ao buscar o gatinho:", erro);
        areaGato.innerHTML = `<p class="text-danger text-center mt-3">Ops! Falha ao buscar o gatinho. Tente novamente.</p>`;
    } finally {
        // Devolve o botão ao estado normal
        btnBuscar.innerText = "Buscar Gatinho Aleatório";
        btnBuscar.disabled = false;
    }
}

// Fica "escutando" o clique do botão para disparar a função
btnBuscar.addEventListener('click', buscarGatinho);

// Função para salvar o gatinho no nosso banco de dados via Spring Boot (POST)
async function salvarGatoNoBanco(catIdOriginal, urlDaImagem) {
    
    // Montamos o "pacote" de dados exatamente com os mesmos nomes que colocamos lá na classe Gato.java no IntelliJ
    const novoGato = {
        catId: catIdOriginal,
        urlImagem: urlDaImagem,
        nome: "Gatinho Fofo" // Um nome padrão por enquanto
    };

    try {
        // Chamamos a nossa própria API (o recepcionista que criamos na porta 8080)
        const resposta = await fetch('http://localhost:8080/gatos', {
            method: 'POST', // Avisamos que queremos SALVAR dados
            headers: {
                'Content-Type': 'application/json' // Avisamos que estamos enviando no formato JSON
            },
            body: JSON.stringify(novoGato) // Transformamos nosso pacote em texto para enviar pela rede
        });

        if (resposta.ok) {
            alert("Sucesso! ❤️ Gatinho salvo no seu MySQL com sucesso!");
        } else {
            alert("Ops! O Java recusou o gatinho. Algo deu errado.");
        }

    } catch (erro) {
        console.error("Erro ao tentar falar com o Java:", erro);
        alert("Erro de conexão. Você tem certeza que o Spring Boot (IntelliJ) ainda está rodando com o botão verde?");
    }
}

const galeriaBanco = document.getElementById('galeria-banco');

// 1. READ (GET): Buscar todos os gatos salvos no MySQL e mostrar na tela
async function carregarGatosBanco() {
    try {
        const resposta = await fetch('http://localhost:8080/gatos');
        const gatos = await resposta.json();
        
        galeriaBanco.innerHTML = ''; // Limpa a galeria antes de carregar
        
        gatos.forEach(gato => {
            galeriaBanco.innerHTML += `
                <div class="col-md-4">
                    <div class="card shadow h-100">
                        <img src="${gato.urlImagem}" class="card-img-top" alt="Gato do banco" style="height: 250px; object-fit: cover;">
                        <div class="card-body d-flex flex-column text-center">
                            <h5 class="card-title fw-bold">${gato.nome}</h5>
                            <p class="text-muted small">ID no Banco: ${gato.id}</p>
                            
                            <div class="mt-auto d-flex justify-content-between">
                                <button class="btn btn-warning btn-sm w-100 me-1" onclick="editarNomeGato(${gato.id}, '${gato.urlImagem}', '${gato.catId}')">✏️ Editar Nome</button>
                                <button class="btn btn-danger btn-sm w-100 ms-1" onclick="deletarGato(${gato.id})">🗑️ Deletar</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
    } catch (erro) {
        console.error("Erro ao carregar galeria:", erro);
    }
}

// 2. DELETE: Deletar um gatinho do banco
async function deletarGato(id) {
    if (confirm("Tem certeza que deseja deletar este gatinho para sempre? 😿")) {
        await fetch(`http://localhost:8080/gatos/${id}`, {
            method: 'DELETE'
        });
        carregarGatosBanco(); // Recarrega a galeria para o gato sumir da tela
    }
}

// 3. UPDATE (PUT): Atualizar o nome do gatinho
async function editarNomeGato(id, urlImagemAtual, catIdAtual) {
    const novoNome = prompt("Qual será o novo nome deste gatinho?");
    
    // Se o usuário digitou um nome e não cancelou
    if (novoNome && novoNome.trim() !== "") {
        const gatoAtualizado = {
            nome: novoNome,
            urlImagem: urlImagemAtual,
            catId: catIdAtual
        };
        
        await fetch(`http://localhost:8080/gatos/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(gatoAtualizado)
        });
        carregarGatosBanco(); // Recarrega a galeria para mostrar o novo nome
    }
}

// Chama a função para carregar a galeria assim que a página abre
carregarGatosBanco();