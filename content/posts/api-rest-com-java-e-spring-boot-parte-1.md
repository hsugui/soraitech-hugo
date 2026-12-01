---
title: "API REST com Java e Spring Boot (Parte 1)"
date: "2023-11-02T18:37:02Z"
slug: "api-rest-com-java-e-spring-boot-parte-1"
url: "/api-rest-com-java-e-spring-boot-parte-1/"
categories: ["Articles", "Português"]
tags: ["como fazer", "java", "rest", "spring", "tecnologia"]
---

#### Um passo a passo para você aprender a fazer uma API REST com Java e Spring Boot do começo ao fim — Parte 1: Preparando o ambiente

<div class="wp-block-ultimate-post-table-of-content ultp-block-43e511">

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

- [Ferramentas utilizadas em um RESTful Web Service](#Ferramentas_utilizadas_em_um_RESTful_Web_Service)
  - [REST](#REST)
  - [Spring](#Spring)
  - [Spring Boot](#Spring_Boot)
  - [Spring Initializr](#Spring_Initializr)
  - [Spring Boot DevTools](#Spring_Boot_DevTools)
  - [Banco de Dados](#Banco_de_Dados)

</div>

</div>

</div>

</div>

<div class="wp-block-kadence-spacer aligncenter kt-block-spacer-1456_3d465c-ef">

<div class="kt-block-spacer kt-block-spacer-halign-center">

------------------------------------------------------------------------

</div>

</div>

Nesta série de artigos criaremos um passo a passo, com certo grau de detalhamento, sobre como desenvolver uma API REST utilizando Java e Spring Boot. Nesta primeira parte, introduziremos uma parte teórica sobre REST e mostraremos quais ferramentas serão usadas.

## Ferramentas utilizadas em um RESTful Web Service

Existem diversas formas e um amplo leque de ferramentas para se construir uma API REST. Aqui, com a linguagem de programação Java, utilizaremos o conjunto bastante popular **Spring + Hibernate** e a IDE **IntelliJ**.

Primeiramente, convém explicar de forma sucinta do que se trata uma “API REST” e porque esse tipo de arquitetura é tão útil.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-2.jpg" class="wp-image-1462" alt="API REST com Java e Spring Boot" />
</figure>

### REST {#REST}

“REST” é um acrônimo de *Representational State Transfer*, isto é, “Transferência Representacional de Estado”. Esses “palavrões” parecem difíceis e podem assustar. Mas a explicação é bem simples. O REST é um conjunto de princípios de arquitetura de software que facilita a transferência, entre cliente e servidor, da representação do estado atual de determinado recurso dentro de uma aplicação. Essa representação acontece por meio de diversos formatos de troca de dados entre sistemas, sendo o <a href="https://www.oracle.com/br/database/what-is-json/" target="_blank" rel="noreferrer noopener">JSON</a> o mais utilizado.

Com o REST, utilizam-se os mesmos conceitos do <a href="https://developer.mozilla.org/pt-BR/docs/Web/HTTP" target="_blank" rel="noreferrer noopener">protocolo HTTP</a> (como os verbos GET e POST), sendo assim uma comunicação de tipo *stateless*, isto é, sem estado. Esse tipo de comunicação estabelece pares de requisição-resposta independentes. Isso significa que o servidor não retém informações (o estado) de requisições anteriores, não trabalhando, portanto, com sessões. O REST, então, consegue nos proporcionar grande facilidade tanto na construção, quanto na execução de APIs.

### Spring {#Spring}

Aliado ao REST, o **<a href="https://spring.io/projects/spring-framework" target="_blank" rel="noreferrer noopener">Spring Framework</a>** também tem muito a acrescentar em termos de praticidade e agilidade na construção, execução e manutenção de aplicações.

Diferentemente do modelo um tanto mais complexo que víamos no Java EE, o Spring tornou o código muito mais simples e amigável. Esse framework é baseado em dois conceitos importantes para o mundo o desenvolvimento de software: **<a href="https://pt.wikipedia.org/wiki/Invers%C3%A3o_de_controle" data-type="link" data-id="https://pt.wikipedia.org/wiki/Invers%C3%A3o_de_controle" target="_blank" rel="noreferrer noopener">Inversão de Controle</a>** (IoC) e **<a href="https://pt.wikipedia.org/wiki/Inje%C3%A7%C3%A3o_de_depend%C3%AAncia" target="_blank" rel="noreferrer noopener">Injeção de Dependência</a>** (DI).

A Inversão de Controle, de forma resumida, significa transferir a responsabilidade de um ente para outro. No nosso caso, inverte-se o controle que temos de construir objetos, isto é, o controle deixa de ser nosso e passa a ser do framework em questão. Uma das formas de se realizar a Inversão de controle é a Injeção de Dependência.

Numa aplicação, a Injeção de Dependências permite que estados sejam determinados por meio da passagem de parâmetros (por meio de construtores ou *setters*, por exemplo). A Injeção de Dependências, então, auxilia o processo de criar e prover instâncias que uma determinada classe precisa para ser utilizada. As dependências da classe, portanto, são providas por alguém que se encontra exterior a ela.

Isso significa que a regra de negócio escrita pelo programador não precisa lidar diretamente com todas as dependências e infraestrutura do projeto. Estas já são obtidas automaticamente. Isso torna o código mais desacoplado e, portanto, mais fácil de ser mantido.

Além disso, o Spring possui <a href="https://spring.io/projects/" rel="noreferrer noopener" target="_blank">diversos módulos</a> para diferentes tipos de aplicação e também permite a integração com ferramentas do Java EE, como <a href="https://www.infoworld.com/article/3379043/what-is-jpa-introduction-to-the-java-persistence-api.html" rel="noreferrer noopener" target="_blank">JPA</a> e <a href="https://www.baeldung.com/javax-validation" rel="noreferrer noopener" target="_blank"><em>Bean Validation</em></a>.

Quem já desenvolveu uma API “à mão”, utilizando *servlets*, tendo que configurar tudo manualmente, mexer em arquivos XML etc., sabe a enorme diferença que o Spring faz na hora de desenvolver um projeto. Ele propiciou um enorme salto de produtividade e agilidade. Desse modo, fica evidente a importância desse framework no contexto atual do desenvolvimento web no mundo todo.

Mas os avanços não param aí. O projeto Spring conseguiu dar mais um passo adiante quando lançou o <a href="https://spring.io/projects/spring-boot" target="_blank" rel="noreferrer noopener"><strong>Spring Boot</strong></a>, o qual proporcionou ainda mais produtividade e agilidade para os desenvolvedores.

### Spring Boot

No dia a dia de uma empresa é evidente que velocidade, agilidade e produtividade são fundamentais. E o Spring Boot foi muito oportuno ao contribuir para uma produção mais fácil e eficiente. Com ele, foi possível aproveitar melhor o tempo, inclusive na questão de manutenção dos códigos. Por ser mais simples e necessitar de menos configurações, a chance de se escrever algo errado, passível de *bug*, diminuiu bastante em relação ao que se via anteriormente.

Com o Spring Boot, torna-se desnecessário o uso de um container de *servlets* na aplicação. Desse modo, não é mais necessária a instalação de um servidor web, como o **[Tomcat](https://tomcat.apache.org/)**, pois este já está embutido no framework. Isso significa também que não se faz mais necessária a criação de um arquivo WAR, pois o *build* da aplicação é gerado no próprio formato JAR, muito mais simples e leve. Para rodar a aplicação e subir na web, basta utilizar uma classe especial (a qual contém um método *main*) criada pelo próprio Spring Boot.

Novamente, a vantagem do Spring Boot em relação às tecnologias anteriores, é a maior produtividade, eficiência e agilidade, pois gasta-se muito menos tempo realizando configurações em diversas partes do projeto, dado que a estrutura do projeto a ser criado já vêm pré-configurada.

### Spring Initializr

Como a economia de tempo é uma das coisas mais importantes no mundo empresarial, quanto mais automatizados os processos, melhor. É aqui que nos deparamos com o <a href="https://start.spring.io/" rel="noreferrer noopener" target="_blank"><strong>Spring Initializr</strong></a>, um gerador de projetos Spring Boot.

Mais uma vez, temos uma tecnologia que torna a criação de uma aplicação muito mais fácil e menos trabalhosa. Não precisamos mais criar manualmente o projeto dentro da IDE (“*Create new Maven project…*” ou “*Create new Dynamic Web Project*”) e configurar o *pom.xml*, o *parent*, as *dependencies* etc. Com o Spring Initializr, basta entrarmos no site, selecionarmos as preferências, darmos nome ao projeto e escolhermos as dependências. O próprio Spring Initializr já preparará um arquivo ZIP, o qual será baixado e então, após descompactado, já estará pronto para ser importado na IDE como um projeto Maven ou Gradle.

<figure class="wp-block-image aligncenter size-large">
<img src="/wp-content/uploads/2023/11/image-1024x459.jpg" class="wp-image-1458" alt="Spring Initializr" />
</figure>

Como mostrado na imagem, em nosso projeto utilizaremos o <a href="https://maven.apache.org/" rel="noreferrer noopener" target="_blank"><strong>Maven</strong></a> e **Java 11**, sendo o nome do projeto “*rest*” e o pacote principal “*com.example.rest*”.

Além disso, é possível ver que nesta API utilizaremos as dependências **Spring Web**, **Spring Data JPA**, **Spring Boot DevTools**, **MySQL Driver** e **Validation**. Outras dependências comumente utilizadas em projetos deste teor, como de **Security **ou de **Cache**, não serão necessárias para os fins deste artigo.

Conforme formos montando a API, a explicação de cada uma dessas dependências será fornecida.

### Spring Boot DevTools {#Spring_Boot_DevTools}

A dependência <a href="https://docs.spring.io/spring-boot/docs/current/reference/html/using-spring-boot.html#using-boot-devtools-restart" target="_blank" rel="noreferrer noopener">Spring Boot DevTools</a>, que foi adicionada na criação do projeto, serve para reiniciar a aplicação automaticamente sempre que alterarmos algo no código e salvarmos. Com isso, ganhamos eficiência, pois não precisamos parar e iniciar manualmente o servidor a cada mudança realizada.

### Banco de Dados

Para o acesso a um banco de dados, utilizaremos a especificação JPA (Java Persistence API) por meio do <a href="https://spring.io/projects/spring-data-jpa" rel="noreferrer noopener" target="_blank">Spring Data JPA</a>, que adicionamos como dependência na criação do projeto. Por padrão, o Spring Boot utiliza o Hibernate como implementação da JPA, que é o <a href="https://pt.wikipedia.org/wiki/Mapeamento_objeto-relacional" rel="noreferrer noopener" target="_blank">ORM</a> mais comum no mercado.

Além disso, também precisamos de uma dependência para um banco de dados. Na criação do projeto, adicionamos o <a href="https://spring.io/guides/gs/accessing-data-mysql/" rel="noreferrer noopener" target="_blank">MySQL Driver</a>. É claro que para tudo funcionar corretamente, deve-se ter instalado o MySQL e ter um usuário e senha para se conectar.

A próxima etapa agora é configurar o acesso ao banco de dados. No arquivo *application.properties* (em *src/main/resources*), que já é fornecido por padrão na criação do projeto Spring Boot, devemos adicionar algumas propriedades relacionadas ao banco. Essas propriedades são padronizadas e é fácil encontrar na internet quais delas devem ser configuradas para os diferentes bancos de dados. No caso do MySQL, a configuração é esta:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1.jpg" class="wp-image-1459" alt="Configuração properties" />
</figure>

Dado o primeiro passo na nossa API REST, precisamos agora escrever as nossas classes, distribuí-las em camadas conforme alguma arquitetura escolhida e, por fim, criar nosso primeiro *endpoint*. Mas isso será feito na <a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-2" target="_blank" rel="noreferrer noopener">Parte 2</a>.

Você pode ver o código completo no <a href="https://github.com/hsugui/rest-api-example" target="_blank" rel="noreferrer noopener">GitHub</a>.

------------------------------------------------------------------------

Está entrando no mundo da programação? Uma boa dica para iniciar seus estudos são os livros <a href="https://amzn.to/3YzB2KB" target="_blank" rel="noreferrer noopener nofollow sponsored">Lógica de Programação – JavaScript e HTML</a> e <a href="https://amzn.to/44apaQB" target="_blank" rel="noreferrer noopener nofollow sponsored">Entendendo Algoritmos – guia ilustrado</a>.

Está interessado em consumir uma API externa? Veja o artigo <a href="https://soraitech.com/consumindo-api-com-java-spring-boot-e-gradle/" target="_blank" rel="noreferrer noopener">Consumindo API com Java, Spring Boot e Gradle</a>.

Quer saber mais sobre APIs REST? Leia nosso artigo sobre as [9 melhores práticas](https://soraitech.com/as-9-melhores-praticas-para-uma-api-rest/)!
