---
title: "API REST com Java e Spring Boot (Parte 5)"
date: "2023-11-02T18:57:22Z"
slug: "api-rest-com-java-e-spring-boot-parte-5"
url: "/api-rest-com-java-e-spring-boot-parte-5/"
categories: ["Articles", "Português"]
tags: ["como fazer", "java", "rest", "spring", "tecnologia"]
---

#### Um passo a passo para você aprender a fazer uma API REST com Java e Spring Boot do começo ao fim — Parte 5: Testando no Postman

<div class="wp-block-ultimate-post-table-of-content ultp-block-298220">

<div class="ultp-block-wrapper">

<div class="ultp-block-toc">

<div class="ultp-toc-header">

<div class="ultp-toc-heading">

Índice

</div>

<div class="ultp-collapsible-toggle ultp-collapsible-right">

<a href="javascript:;" class="ultp-collapsible-icon ultp-collapsible-open"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdib3g9IjAgMCAzNC4xIDE5Ljk1Ij48cGF0aCBkPSJNMzIuMDUgMTkuOTQ5YTIuMDQxIDIuMDQxIDAgMCAxLTEuNDUtLjZMMTcuMDUgNS44IDMuNDk4IDE5LjM0OWEyLjA1IDIuMDUgMCAwIDEtMi45LTIuOWwxNi40NS0xNi40NSAxNi40NDggMTYuNDVhMi4wNSAyLjA1IDAgMCAxLTEuNDQ4IDMuNSIgLz48L3N2Zz4=" /></a><a href="javascript:;" class="ultp-collapsible-icon ultp-collapsible-hide"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdib3g9IjAgMCAzNC4xIDE5Ljk1Ij48cGF0aCBkPSJNMzIuMDUgMTkuOTQ5YTIuMDQxIDIuMDQxIDAgMCAxLTEuNDUtLjZMMTcuMDUgNS44IDMuNDk4IDE5LjM0OWEyLjA1IDIuMDUgMCAwIDEtMi45LTIuOWwxNi40NS0xNi40NSAxNi40NDggMTYuNDVhMi4wNSAyLjA1IDAgMCAxLTEuNDQ4IDMuNSIgLz48L3N2Zz4=" /></a>

</div>

</div>

<div class="ultp-block-toc-style1 ultp-block-toc-body" style="display:block;">

- [Postman](#Postman)

</div>

</div>

</div>

</div>

<div class="wp-block-kadence-spacer aligncenter kt-block-spacer-1495_4017da-68">

<div class="kt-block-spacer kt-block-spacer-halign-center">

------------------------------------------------------------------------

</div>

</div>

Esta é a parte 5 da série ***API REST com Java e Spring Boot***. Se você chegou direto aqui, comece pela <a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-1/" target="_blank" rel="noreferrer noopener">parte 1</a>.

Nesta parte, finalmente realizaremos os testes dos métodos que criamos e veremos se nossa API funciona mesmo.

Caso tivéssemos criado uma aplicação que tivesse somente métodos GET, seria possível testá-la diretamente na barra do navegador. Entretanto, como nossa API lida com **cadastros** e **atualizações**, isto é, os métodos POST e PUT, faz-se necessário o uso de alguma ferramenta para nos auxiliar nos testes. E é para isso que serve o <a href="https://www.postman.com/" rel="noreferrer noopener" target="_blank">Postman</a>.

## Postman

Primeiramente, testaremos o cadastro de usuários. Para isso, no Postman devemos selecionar o método POST, digitar o endereço da aplicação (“http://localhost:8080/users”) e selecionar Body -\> raw -\> JSON. Feito isso, é só escrever em JSON no corpo da requisição os atributos e os valores que desejamos cadastrar.

Com a aplicação rodando, disparamos a requisição clicando em “Send” e obtemos o seguinte resultado:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-21.jpg" class="wp-image-1497" alt="POST no Postman" />
<figcaption aria-hidden="true">POST no Postman</figcaption>
</figure>

Como podemos ver, temos como resposta o código **201**, que significa que algo foi criado com sucesso. No corpo da resposta temos em JSON exatamente o que esperávamos, inclusive a criação de um id (é 4 porque eu já havia cadastrado usuários antes).

Se realizarmos, então, um *select* no banco, podemos ver que o cadastro realmente foi adicionado com sucesso.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-22.jpg" class="wp-image-1498" alt="Consulta no MySQL" />
<figcaption aria-hidden="true">Consulta no MySQL</figcaption>
</figure>

Se lembrarmos bem, em UserForm utilizamos algumas anotações do *Bean Validation*, como a @NotNull e a @CPF. Testemos então essa validação. Ao fazermos uma requisição com o campo de e-mail vazio e com um CPF que não existe, temos como resposta o código **400** e suas respectivas mensagens de erro.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-23.jpg" class="wp-image-1499" alt="Exemplo de erro 400" />
<figcaption aria-hidden="true">Exemplo de erro 400</figcaption>
</figure>

No cabeçalho da requisição, um recurso muito interessante que podemos utilizar é o *Accept-Language*. Como definimos na classe ErrorHandler, o erro que volta como resposta pode depender do local em que estamos (ou, no caso, selecionamos). No exemplo abaixo, selecionamos a língua alemã e a mensagem de erro foi retornada, é claro, em alemão.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-24.jpg" class="wp-image-1500" alt="Exemplo com Accept-Language" />
<figcaption aria-hidden="true">Exemplo com Accept-Language</figcaption>
</figure>

A mensagem de CPF veio em português pois definimos essa mensagem específica na anotação de nossa classe Form DTO. A adaptação da língua que vem na resposta só acontecerá se nenhuma mensagem for definida.

Com o método GET selecionado, podemos obter a lista toda de usuários cadastrados:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-25.jpg" class="wp-image-1501" alt="Lista de usuários com GET" />
<figcaption aria-hidden="true">Lista de usuários com GET</figcaption>
</figure>

Caso passemos um id como parâmetro na requisição, obtemos apenas o usuário cujo id foi especificado:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-26.jpg" class="wp-image-1502" alt="Usuário específico" />
<figcaption aria-hidden="true">Usuário específico</figcaption>
</figure>

Se quisermos alterar algum dado de um usuário, utilizamos o método PUT e passamos também um id como parâmetro. No corpo da requisição, especificamos qual atributo e qual valor queremos alterar.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-27.jpg" class="wp-image-1503" alt="Alteração com PUT" />
<figcaption aria-hidden="true">Alteração com PUT</figcaption>
</figure>

E se tentarmos alterar os campos de CPF ou data de nascimento, vemos que eles não são alterados, devido aos atributos que estabelecemos na classe UserUpdateForm:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-28.jpg" class="wp-image-1504" alt="Tentativa de alteração de dados que não podem ser alterados" />
<figcaption aria-hidden="true">Tentativa de alteração de dados que não podem ser alterados</figcaption>
</figure>

Por fim, temos o método DELETE. Para usá-lo, basta o selecionarmos e passarmos o id do usuário que queremos remover.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-29.jpg" class="wp-image-1505" alt="Remoção com DELETE" />
<figcaption aria-hidden="true">Remoção com DELETE</figcaption>
</figure>

Obtivemos como resposta o código **200 **(OK), então significa que deu certo. Ao fazermos o GET novamente na lista toda de usuários, vemos que o Charlinho, que tinha o id 1, foi removido com sucesso.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-30.jpg" class="wp-image-1506" alt="Adeus, Charlinho" />
<figcaption aria-hidden="true">Adeus, Charlinho</figcaption>
</figure>

Como estabelecemos o CPF e o e-mail como *unique keys*, não podemos cadastrar dados desses atributos que sejam repetidos. Ao tentarmos cadastrar um usuário com um CPF que já existe no banco, por exemplo, obtemos o seguinte resultado:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-31.jpg" class="wp-image-1507" alt="Erro 500" />
<figcaption aria-hidden="true">Erro 500</figcaption>
</figure>

O código que aparece é o **500 **(*Internal Server Error*) pois se trata de um erro no lado do servidor. É por isso que não veio uma mensagem mais “bonitinha”, como as que tratamos quando o erro se dá no lado do cliente (código **400**, por exemplo).

E assim encerramos os nossos testes de todos os métodos CRUD no Postman. Vimos os casos de sucesso e de erro e está tudo funcionando como esperado.

Uma próxima etapa na construção de nossa API REST seria a criação de novas entidades para podemos estabelecer relações entre elas (*one to many*, *many to one* e *many to many*). Mas hoje, paremos por aqui.

Você pode ver o código completo no <a href="https://github.com/hsugui/rest-api-example" target="_blank" rel="noreferrer noopener">GitHub</a>.

------------------------------------------------------------------------

Está entrando no mundo da programação? Uma boa dica para iniciar seus estudos são os livros <a href="https://amzn.to/3YzB2KB" target="_blank" rel="noreferrer noopener">Lógica de Programação – JavaScript e HTML</a> e <a href="https://amzn.to/44apaQB" target="_blank" rel="noreferrer noopener">Entendendo Algoritmos – guia ilustrado</a>.

Está interessado em consumir uma API externa? Veja o artigo <a href="https://soraitech.com/consumindo-api-com-java-spring-boot-e-gradle/" target="_blank" rel="noreferrer noopener">Consumindo API com Java, Spring Boot e Gradle</a>.

Quer saber mais sobre APIs REST? Leia nosso artigo sobre as [9 melhores práticas](https://soraitech.com/as-9-melhores-praticas-para-uma-api-rest/)!
