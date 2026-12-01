---
title: "API REST com Java e Spring Boot (Parte 3)"
date: "2023-11-02T18:51:51Z"
slug: "api-rest-com-java-e-spring-boot-parte-3"
url: "/api-rest-com-java-e-spring-boot-parte-3/"
categories: ["Articles", "Português"]
tags: ["como fazer", "java", "rest", "spring", "tecnologia"]
---

#### Um passo a passo para você aprender a fazer uma API REST com Java e Spring Boot do começo ao fim — Parte 3: Banco de dados e Tratamento de erros

<div class="wp-block-ultimate-post-table-of-content ultp-block-66ca30">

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

- [MySQL](#MySQL)
- [Simplificação do JSON](#Simplificação_do_JSON)

</div>

</div>

</div>

</div>

<div class="wp-block-kadence-spacer aligncenter kt-block-spacer-1481_b469ad-63">

<div class="kt-block-spacer kt-block-spacer-halign-center">

------------------------------------------------------------------------

</div>

</div>

Esta é a parte 3 da série ***API REST com Java e Spring Boot***. Se você chegou direto aqui, comece pela <a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-1/" target="_blank" rel="noreferrer noopener">parte 1</a>.

Nesta Parte 3, veremos como ficou o nosso banco de dados após rodarmos o programa pela primeira vez e depois faremos uma simplificação do JSON que obtemos como resposta quando ocorre um erro.

## MySQL

Como estamos utilizando o Hibernate, nossas tabelas e suas respectivas colunas são criadas automaticamente à execução da aplicação.

Como podemos ver, o Spring nos facilita as coisas a ponto de não termos que mexer diretamente com SQL. Com as anotações colocadas em nossas classes, temos o seguinte resultado:

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-13.jpg" class="wp-image-1482" alt="Tabela “users” criada no banco de dados com suas colunas" />
<figcaption aria-hidden="true">Tabela “users” criada no banco de dados com suas colunas</figcaption>
</figure>

Desse modo, nosso id é a chave primária e o CPF e o e-mail são chaves únicas. Se tentarmos cadastrar um usuário com um e-mail ou um CPF que já existe no sistema, ocorrerá um erro.

## Simplificação do JSON

O próximo passo agora é simplificar o JSON enviado como resposta pelo Spring em caso de ocorrência de erros. Por padrão, é retornado a nós um JSON enorme e pouco legível. Para melhorar essa apresentação, devemos recorrer ao uso de um “interceptador”.

Fazemos isso criando uma classe isolada para tratar erros. Esse tratamento, por estar fora do *controller* no qual estamos trabalhando, dará conta de tratar os erros de todos os *controllers* presentes na aplicação.

Criamos então a classe ErrorHandler no pacote *com.example.rest.config.validation*.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-14.jpg" class="wp-image-1484" alt="Classe ErrorHandler" />
<figcaption aria-hidden="true">Classe ErrorHandler</figcaption>
</figure>

A classe possui a anotação <a href="https://docs.spring.io/spring-framework/docs/current/javadoc-api/org/springframework/web/bind/annotation/RestControllerAdvice.html" rel="noreferrer noopener" target="_blank">@RestControllerAdvice</a>, que serve para podermos realizar o tratamento de erro no REST. O único método da classe é o *handle*, que recebe uma MethodArgumentNotValidException como parâmetro e retorna uma List\<ErrorFormDto\>.

Essa lista retornada é um ErrorFormDto, cuja função é representar o erro de formulário. Como qualquer DTO, a classe possui os atributos, o construtor inicializando esses atributos e a anotação @Data. A classe também fica no pacote de *validation*.

Os atributos que serão retornados pelo JSON quando houver uma exceção são apenas o campo no qual o erro ocorreu e a mensagem de erro.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-15.jpg" class="wp-image-1485" alt="Classe ErrorFormDto" />
<figcaption aria-hidden="true">Classe ErrorFormDto</figcaption>
</figure>

Voltando ao método *handle*, para obtermos os erros que aconteceram na requisição, chamamos os métodos *getBindingResult* e *getFieldErrors* na *exception* que foi passada como parâmetro e atribuímos isso a uma variável de lista de erros.

Essa lista contém os erros que estamos procurando. Entretanto, como o método retorna uma lista de ErrorFormDto, devemos criar uma variável dto e iniciar uma ArrayList, na qual adicionaremos os erros encontrados. Percorrendo a lista de fieldErrors, para cada elemento encontrado criamos um objeto ErrorFormDto e o armazenamos em nossa ArrayList.

Dentro de um *forEach*, para criarmos um objeto ErrorFormDto, devemos fornecer os parâmetros field e errorMessage. Para o primeiro, é só usar o método *getField*. Para o segundo, precisamos criar uma String que recebe uma MessageSource que foi injetada na classe (@Autowired). Essa é uma classe do Spring que nos auxilia a obter mensagens de erro, inclusive dependentes do local, por meio do LocaleContextHolder.*getLocale*.

Além disso, para avisar ao Spring que o método será usado quando houver alguma exceção dentro de algum *controller*, usamos a anotação @ExceptionHandler, passando como parâmetro o tipo de exceção que ocorre em validação de formulários: MethodArgumentNotValidException.class.

Para garantir que seja devolvido o status 400 quando houver uma exceção, devemos utilizar a anotação @ResponseStatus, passando como parâmetro o código HttpStatus.*BAD_REQUEST*.

É assim que obtemos um JSON simplificado quando acontece uma exceção.

Em nossa API REST ainda precisamos implementar os métodos de atualização (PUT) e remoção (DELETE) de usuários e realizar os testes de requisição no Postman. Vamos, então, para a <a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-4" target="_blank" rel="noreferrer noopener">Parte 4</a>.

Você pode ver o código completo no <a href="https://github.com/hsugui/rest-api-example" target="_blank" rel="noreferrer noopener">GitHub</a>.

------------------------------------------------------------------------

Está entrando no mundo da programação? Uma boa dica para iniciar seus estudos são os livros <a href="https://amzn.to/3YzB2KB" target="_blank" rel="noreferrer noopener">Lógica de Programação – JavaScript e HTML</a> e <a href="https://amzn.to/44apaQB" target="_blank" rel="noreferrer noopener">Entendendo Algoritmos – guia ilustrado</a>.

Está interessado em consumir uma API externa? Veja o artigo <a href="https://soraitech.com/consumindo-api-com-java-spring-boot-e-gradle/" target="_blank" rel="noreferrer noopener">Consumindo API com Java, Spring Boot e Gradle</a>.

Quer saber mais sobre APIs REST? Leia nosso artigo sobre as [9 melhores práticas](https://soraitech.com/as-9-melhores-praticas-para-uma-api-rest/)!
