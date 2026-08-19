CatBook - Frontend

Este é o frontend da aplicação CatBook, uma rede social focada em descobrir e salvar fotos de gatinhos. 
O objetivo desta interface é permitir que o usuário busque imagens aleatórias de gatos na internet e crie uma galeria personalizada com seus favoritos,
podendo editar seus nomes ou deletá-los.

API Pública Consumida
Para gerar as fotos aleatórias, esta aplicação consome a TheCatAPI:
`https://api.thecatapi.com/v1/images/search`

Como abrir e utilizar a aplicação
1. Faça o download deste repositório ou clone para o seu computador.
2. Certifique-se de que a API do Backend (Spring Boot) esteja rodando na sua máquina na porta `8080`.
3. Dê um duplo clique no arquivo `index.html` para abri-lo diretamente no seu navegador.
4. Clique no botão "Buscar Gatinho Aleatório" e, se gostar da foto, clique em "Salvar no meu CatBook" para enviar os dados para a sua galeria.
5. Role a página para baixo para ver sua galeria, onde você pode Editar ou Deletar os gatinhos salvos.
