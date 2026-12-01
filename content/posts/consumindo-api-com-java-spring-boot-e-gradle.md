---
title: "Consumindo API com Java, Spring Boot e Gradle"
date: "2023-11-04T21:23:18Z"
slug: "consumindo-api-com-java-spring-boot-e-gradle"
url: "/consumindo-api-com-java-spring-boot-e-gradle/"
categories: ["Articles", "Português"]
tags: ["api", "gradle", "java", "rest", "spring"]
---

#### Consumindo API com Java, Spring Boot e Gradle: um passo a passo simples e direto, utilizando a API do Studio Ghibli.

<div class="wp-block-ultimate-post-table-of-content ultp-block-14647f">

<div class="ultp-block-wrapper">

<div class="ultp-block-toc">

<div class="ultp-toc-header">

<div class="ultp-toc-heading">

Table of contents

</div>

<div class="ultp-collapsible-toggle ultp-collapsible-right">

<a href="javascript:;" class="ultp-collapsible-icon ultp-collapsible-open"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdib3g9IjAgMCAzNC4xIDE5Ljk1Ij48cGF0aCBkPSJNMzIuMDUgMTkuOTQ5YTIuMDQxIDIuMDQxIDAgMCAxLTEuNDUtLjZMMTcuMDUgNS44IDMuNDk4IDE5LjM0OWEyLjA1IDIuMDUgMCAwIDEtMi45LTIuOWwxNi40NS0xNi40NSAxNi40NDggMTYuNDVhMi4wNSAyLjA1IDAgMCAxLTEuNDQ4IDMuNSIgLz48L3N2Zz4=" /></a><a href="javascript:;" class="ultp-collapsible-icon ultp-collapsible-hide"><img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdib3g9IjAgMCAzNC4xIDE5Ljk1Ij48cGF0aCBkPSJNMzIuMDUgMTkuOTQ5YTIuMDQxIDIuMDQxIDAgMCAxLTEuNDUtLjZMMTcuMDUgNS44IDMuNDk4IDE5LjM0OWEyLjA1IDIuMDUgMCAwIDEtMi45LTIuOWwxNi40NS0xNi40NSAxNi40NDggMTYuNDVhMi4wNSAyLjA1IDAgMCAxLTEuNDQ4IDMuNSIgLz48L3N2Zz4=" /></a>

</div>

</div>

<div class="ultp-block-toc-style1 ultp-block-toc-body" style="display:block;">

- [Configurando o ambiente](#Configurando_o_ambiente)
- [Arquitetura, classes e endpoints do projeto](#Arquitetura,_classes_e_endpoints_do_projeto)
  - [Model](#Model)
  - [Service](#Service)
  - [Controller](#Controller)
- [Testando com o Postman](#Testando_com_o_Postman)
- [Criando métodos para melhorar nossas pesquisas](#Criando_métodos_para_melhorar_nossas_pesquisas)
  - [Pesquisando por título](#Pesquisar_por_título)
  - [Adicionando mais atributos à classe Film](#Adicionando_mais_atributos_à_classe_Film)
  - [Listando os diretores](#Listando_os_diretores)
  - [Obtendo os filmes mais recentes](#Obtendo_os_filmes_mais_recentes)
  - [Melhorando o código e testando (de novo) no Postman](#Melhorando_o_código_e_testando_de_novo_no_Postman)
- [Conclusão](#Conclusão)

</div>

</div>

</div>

</div>

<div class="wp-block-kadence-spacer aligncenter kt-block-spacer-1526_10c873-a2">

<div class="kt-block-spacer kt-block-spacer-halign-center">

------------------------------------------------------------------------

</div>

</div>

Este guia sobre como consumir uma API externa foi escrito para quem já tem algum conhecimento em Java, Spring Boot, Gradle, REST (ou outras linguagens, frameworks, ferramentas de automação e arquiteturas). Caso você esteja iniciando seus estudos, recomendo começar com a série de tutoriais <a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-1/" target="_blank" rel="noreferrer noopener"><strong>API REST com Java e Spring Boot</strong></a>.

Neste tutorial, vamos usar a <a href="https://ghibliapi.vercel.app/#section/Studio-Ghibli-API" target="_blank" rel="noreferrer noopener nofollow">Studio Ghibli API</a>.

> <span style="text-decoration: underline;">Observação</span>: quando este artigo foi escrito, o endereço da API utilizada era *https://ghibliapi.herokuapp.com/*, atualmente fora do ar. Tudo indica que a mesma API foi transferida para *https://ghibliapi.vercel.app/*.

## Configurando o ambiente

Como usual, aqui também usaremos o <a href="https://start.spring.io/" target="_blank" rel="noreferrer noopener">Spring Initializr</a>, uma ferramenta que vai nos ajudar a agilizar o processo de configuração e estruturação das bases de nossa aplicação.

<figure class="wp-block-image aligncenter size-large">
<img src="/wp-content/uploads/2023/10/spring1-1024x500.jpg" class="wp-image-1428" alt="Spring Initializr" />
<figcaption aria-hidden="true">Spring Initializr</figcaption>
</figure>

Como você pode ver, vamos usar somente as dependências **Spring Web** e **<a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-1/#Spring_Boot_DevTools" target="_blank" rel="noreferrer noopener">Spring Boot Dev Tools</a>**. A primeira nos ajuda a construir aplicações web e <a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-1/#REST" target="_blank" rel="noreferrer noopener">RESTful</a>, enquanto a segunda nos permite realizar reinicializações rápidas da nossa aplicação. Como ainda não estamos lidando com banco de dados, não vamos selecionar Spring Data JPA ou outras dependências de driver de banco de dados por enquanto. Se pretendermos nos conectar a um banco de dados posteriormente, poderemos simplesmente adicionar novas dependências ao nosso projeto a qualquer momento.

Após baixar o ZIP fornecido pelo Spring Initializr, podemos importar o projeto para nossa IDE. Aqui estou utilizando o <a href="https://www.jetbrains.com/idea/" target="_blank" rel="noreferrer noopener">IntelliJ IDEA</a>.

Diferentemente do Maven, no qual as dependências são colocadas no arquivo *pom.xml* , no Gradle temos o arquivo *build.gradle* para definir nossas configurações e dependências.

<figure class="wp-block-image aligncenter size-large">
<img src="/wp-content/uploads/2023/10/api1-1024x546.jpg" class="wp-image-1429" alt="Gradle" />
<figcaption aria-hidden="true">Gradle</figcaption>
</figure>

Feito isso, podemos começar a escrever o código da nossa aplicação.

E como a ideia é deixar tudo o mais simples possível, vamos consumir uma API que não requer autenticação. Existem muitas APIs gratuitas divertidíssimas por aí. Como dito antes, aqui vamos brincar com a <a href="https://ghibliapi.vercel.app/#section/Studio-Ghibli-API" target="_blank" rel="noreferrer noopener nofollow">API do Studio Ghibli</a>.

## Arquitetura, classes e endpoints do projeto

Neste projeto, vamos usar a arquitetura *Controller-Service-Model*. Ela é bastante útil quando vamos trabalhar com pequenas aplicações REST.

Então, vamos começar com o nosso *Model*.

### Model

Como estamos brincando com o Studio Ghibli, os principais objetos da nossa aplicação serão os filmes. Assim, no *package* "model", podemos criar a classe **Film**. Por enquanto, teremos apenas três atributos: *title*, *original_title* e *original_title_romanised*. Devemos escrever exatamente assim, pois é assim que esses campos foram criados na API (para verificar isso, você pode acessar a <a href="https://ghibliapi.vercel.app/#tag/Films" target="_blank" rel="noreferrer noopener nofollow">documentação</a>).

No mundo da POO (Programação Orientada a Objetos), como sempre, devemos ter os métodos *getter*. Como não estamos usando o <a href="https://projectlombok.org/" target="_blank" rel="noreferrer noopener nofollow">Lombok</a>, devemos escrevê-los por conta própria.

Then our **Film** class will look like this:

Então, nossa classe **Film** ficará assim:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/api2.jpg" class="wp-image-1430" alt="Classe Film" />
<figcaption aria-hidden="true">Classe Film</figcaption>
</figure>

Agora vamos para a camada *Service*.

### Service

Como sempre, primeiro vamos criar o *package* "service". Em seguida, criamos a classe **FilmService** dentro dele. A primeira coisa que devemos fazer após a criação da classe é escrever a anotação **@Service** do Spring.

Em seguida, devemos instanciar um objeto **RestTemplate** e marcá-lo com a anotação **@Autowired** (já que estamos lidando com <a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-1/#Spring" target="_blank" rel="noreferrer noopener">injeção de dependência</a>).

Por enquanto, vamos ter apenas dois métodos. O primeiro vai servir para consumir a Ghibli API e retornar todas as suas informações. Chamaremos esse método de *findAllFilmsComplete*. Este método vai retornar um array Object, que será acessado por meio do template que declaramos anteriormente, usando seu método *getForObject* e passando o URL da API como parâmetro.

Nosso segundo método será o *findAllFilms*, que retornará um array de objetos Film. Da mesma forma, vamos usar o método *getForObject* e passar o URL da API como parâmetro. A diferença aqui é que estamos usando a classe Film (isto é, nosso modelo). Isso significa que os campos que serão retornados são somente aqueles que escrevemos como atributos na classe Film – portanto não teremos as informações completas dos filmes, mas apenas as que escolhemos.

Nossa classe **FilmService** ficará assim:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/api3.jpg" class="wp-image-1431" alt="Classe FilmService" />
<figcaption aria-hidden="true">Classe FilmService</figcaption>
</figure>

### Controller

Por último, mas não menos importante, devemos escrever nossa classe **FilmController** no *package* "controller". Primeiro, marcamos a classe com as anotações **@RestController** e **@RequestMapping** do Spring. Em seguida, declaramos um objeto **FilmService** com a anotação **@Autowired**.

Agora só precisamos escrever os métodos que chamarão os métodos do *service*. Para chamar o método *findAllFilmsComplete *, criamos um método *getAllFilmsComplete* que também retorna um array Object e o anotamos com **@GetMapping** (passando como parâmetro o caminho que será chamado).

E para chamar o método *findAllFilms*, criamos um método *getAllFilms* que retorna um array de objetos Film. Também o anotamos com **@GetMapping**, mas desta vez não precisamos passar um parâmetro, pois queremos chamá-lo no URL raiz.

Nossa classe *controller* ficará assim:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/api4.jpg" class="wp-image-1432" alt="Classe FilmController" />
<figcaption aria-hidden="true">Classe FilmController</figcaption>
</figure>

Você pode ter notado que não estamos trabalhando com uma camada *Repository* em nossa arquitetura. A razão disso é que, por enquanto, não estamos nos conectando a um banco de dados, portanto não estamos salvando nenhuma informação. É por isso que não precisamos de repositórios e [DTOs](https://soraitech.com/api-rest-com-java-e-spring-boot-parte-2/#DTO).

Falta apenas uma etapa para executarmos e testarmos nossa aplicação. Na classe **ExternalApiApplication** (aquela que foi criada automaticamente pelo Spring Initializr), devemos escrever um método que crie (através de um **RestTemplateBuilder**) e retorne um **RestTemplate** e marcá-lo com a anotação **@Bean** do Spring. Como mostra a <a href="https://docs.spring.io/spring-framework/reference/core/beans/java/bean-annotation.html" target="_blank" rel="noreferrer noopener nofollow">documentação</a>, essa anotação é usada para indicar que um método produz um *bean* a ser gerenciado pelo contêiner do Spring.

Vai ficar assim:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/api5.jpg" class="wp-image-1433" alt="Classe ExternalApiApplication" />
<figcaption aria-hidden="true">Classe ExternalApiApplication</figcaption>
</figure>

Agora estamos prontos para testar as chamadas para a API com o <a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-5/" target="_blank" rel="noreferrer noopener">Postman</a>.

## Testando com o Postman

Depois de executar a aplicação Spring Boot, podemos ir ao Postman e fazer uma solicitação GET para *http://localhost:8080/*.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/postman1.jpg" class="wp-image-1434" alt="Movies in Postman" />
<figcaption>Filmes</figcaption>
</figure>

Como você pode ver, foram retornados todos os filmes da Ghibli com os campos que definimos em nossa classe **Film**.

Se fizermos uma solicitação para *http://localhost:8080/complete*, todos os filmes serão retornados com suas informações completas, assim como quando fazemos uma solicitação diretamente ao URL original da API.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/postman2.jpg" class="wp-image-1435" alt="Informações completas dos filmes" />
<figcaption aria-hidden="true">Informações completas dos filmes</figcaption>
</figure>

<figure class="wp-block-image size-full">
<img src="/wp-content/uploads/2023/10/postman3.jpg" class="wp-image-1436" alt="URL da API" />
<figcaption aria-hidden="true">URL da API</figcaption>
</figure>

Com isso, conseguimos fazer o básico de como consumir uma API externa utilizando Java, Spring Boot e Gradle.

Agora podemos ir além e brincar um pouco.

## Criando métodos para melhorar nossas pesquisas

### Pesquisando por título

Uma forma de melhorar nossas consultas à API é, por exemplo, criando um método que encontre todos os filmes que contenham a palavra (ou parte da palavra) que você digitou.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/methods1.jpg" class="wp-image-1437" alt="findFilmsByTitle method" />
</figure>

Por exemplo, podemos escrever o método *findFilmsByTitle* em nossa classe de *service*, como mostrado acima, e chamá-lo no *controller*, como mostrado abaixo.

<figure class="wp-block-image aligncenter size-full is-resized">
<img src="/wp-content/uploads/2023/10/methods2.jpg" class="wp-image-1438" style="aspect-ratio:5.483606557377049;width:669px;height:auto" alt="getFilmsByTitle method" />
</figure>

Quando fazemos a requisição para o caminho *http://localhost:8080/title* passando o parâmetro "ki", por exemplo, obtemos todos os filmes que contêm essa *substring*. Observe que funciona tanto para o campo "title" quanto para o campo "original_title_romanised", e também para letras maiúsculas e minúsculas.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/postman4.jpg" class="wp-image-1439" alt="Title in Postman" />
</figure>

### Adicionando mais atributos à classe Film

Para obter mais informações sobre os filmes, podemos adicionar à nossa classe **Film** mais atributos que correspondem aos campos JSON.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/api6.jpg" class="wp-image-1440" alt="Film class" />
</figure>

Só de adicionarmos os atributos e seus *getters* à nossa classe, eles já serão retornados quando fizermos uma solicitação ao nosso caminho raiz.

<figure class="wp-block-image aligncenter size-large">
<img src="/wp-content/uploads/2023/10/postman5-1024x565.jpg" class="wp-image-1441" alt="Return in Postman" />
</figure>

### Listando os diretores

Também podemos obter uma lista com os nomes de todos os diretores que trabalharam nos filmes do Studio Ghibli. Uma maneira de fazer isso é criar um método como este na classe *service*:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/methods3.jpg" class="wp-image-1442" alt="findDirectors method" />
</figure>

### Obtendo os filmes mais recentes

Outra listagem interessante que podemos fazer é ordenar os filmes dos mais novos para os mais antigos. Para isso podemos criar dois métodos: um *private* apenas para ordenar a lista, e um *public* que vai pegar a lista e chamar o primeiro para ordená-la e retorná-la. Pode ser algo assim:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/methods4.jpg" class="wp-image-1443" alt="findFilmsByNewest method" />
</figure>

### Melhorando o código e testando (de novo) no Postman

Você pode ter notado que não estamos mais usando nosso template em cada um dos métodos. Como muitos dos nossos métodos usam o mesmo objeto, é melhor declará-lo apenas uma vez, no início da nossa classe:

<figure class="wp-block-image size-full">
<img src="/wp-content/uploads/2023/10/methods5.jpg" class="wp-image-1444" alt="filmArray" />
</figure>

Então, podemos chamar nossos novos métodos *service* em nossa classe *controller* assim:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/methods6.jpg" class="wp-image-1445" alt="getDirectors method" />
</figure>

No Postman, quando fazemos requisições ao *endpoint* "directors", obtemos uma lista de todos os diretores que fizeram parte de um filme da Ghibli:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/10/postman6.jpg" class="wp-image-1447" alt="Directors in Postman" />
</figure>

E se fizermos requisições ao *endpoint* "newest", obteremos uma lista com todos os filmes, do mais novo ao mais antigo:

<figure class="wp-block-image aligncenter size-large">
<img src="/wp-content/uploads/2023/10/postman7-1024x576.jpg" class="wp-image-1448" alt="Newest in Postman" />
</figure>

## Conclusão

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/ghibli2.jpg" class="wp-image-1533" alt="Consumindo API com Java, Spring Boot e Gradle" />
</figure>

É assim que você pode consumir uma API externa e se divertir com ela em sua aplicação. Existem muitos métodos que você pode criar para obter diversas informações sobre os filmes do Studio Ghibli. Seja criativo e continue explorando essa e outras APIs!

Você pode acessar o código completo deste projeto no <a href="https://github.com/hsugui/consuming-external-api" target="_blank" rel="noreferrer noopener">GitHub</a>.

------------------------------------------------------------------------

Gosta de lógica de programação e de estudar algoritmos? Os livros <a href="https://amzn.to/3YzB2KB" target="_blank" rel="noreferrer noopener">Lógica de Programação – JavaScript e HTML</a> e <a href="https://amzn.to/44apaQB" target="_blank" rel="noreferrer noopener">Entendendo Algoritmos – guia ilustrado</a> são uma excelente dica para se aprofundar nesses temas.

Quer fazer uma API REST completa, do início ao fim, utilizando [boas práticas](https://soraitech.com/as-9-melhores-praticas-para-uma-api-rest/), integrando com banco de dados até realizar testes no Postman? Veja a série [API REST com Java e Spring Boot](https://soraitech.com/api-rest-com-java-e-spring-boot-parte-1/).
