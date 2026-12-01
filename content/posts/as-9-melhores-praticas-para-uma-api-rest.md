---
title: "API REST: confira as 9 melhores práticas"
date: "2023-06-04T18:42:56Z"
slug: "as-9-melhores-praticas-para-uma-api-rest"
url: "/as-9-melhores-praticas-para-uma-api-rest/"
categories: ["Articles"]
tags: ["api rest", "boas praticas", "dicas", "melhores praticas", "programacao"]
---

Não sabe quais são as melhores práticas para uma API REST? Siga as nossas dicas e você terá um código limpo e de acordo com as práticas de mercado.

Esses dias eu estava pesquisando sobre APIs <a href="https://pt.wikipedia.org/wiki/REST" target="_blank" rel="noreferrer noopener">REST</a>, estilos de arquitetura e boas práticas e me deparei com um vídeo que lista as 9 melhores práticas no desenvolvimento de uma API desse tipo.

Como não vi muito material sobre isso em português, resolvi fazer esta publicação, tanto para me auxiliar em meus estudos, quanto para ajudar alguém que porventura encontre este artigo.

<div class="wp-block-ultimate-post-table-of-content ultp-block-7da47d">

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

- [Quais a 9 melhores práticas para desenvolver uma API REST?](#Quais_a__melhores_práticas_para_desenvolver_uma_API_do_tipo_REST?)
  - [1. Usar JSON](#7d46)
  - [2. Usar substantivos em vez de verbos para nomear os endpoints](#b092)
  - [3. Nomear as collections usando plural](#1eeb)
  - [4. Usar nesting em recursos para explicitar as relações hierárquicas](#874b)
  - [5. Fazer tratamento de erro e fornecer códigos específicos de resposta](#2be5)
  - [6. Usar filtros, ordenação e paginação](#f6f9)
  - [7. Fazer versionamento](#d512)
  - [8. Fazer a documentação da API](#d1e5)
  - [9. Usar SSL/TLS](#5cac)

</div>

</div>

</div>

</div>

{{< youtube VsSBnLGM340 >}}

O vídeo do [Merixstudio](https://www.merixstudio.com/)

Além do vídeo, o Merixstudio também publicou um <a href="https://www.merixstudio.com/blog/best-practices-rest-api-development/" rel="noreferrer noopener" target="_blank">artigo</a> descrevendo essas boas práticas. Entretanto, em vez de simplesmente fazer uma tradução do artigo, preferi escrever sobre isso de forma resumida e com as minhas próprias palavras, apenas tomando esse material como base.

Dado que o REST se trata apenas de uma arquitetura e não de um framework, podemos utilizá-lo de diversas maneiras, sem muitas restrições. E é por isso mesmo que aqui estamos tratando de “boas práticas” e não de obrigações. Uma API pode funcionar sem a adoção de boas práticas, mas não é o recomendado se você quiser fazer uma coisa boa para que as outras pessoas possam usar.

Portanto, vamos a elas.

## Quais a 9 melhores práticas para desenvolver uma API REST?

### 1. Usar JSON

Como é sabido, o REST permite diferentes formatos de troca de dados, tais como texto puro, XML e vários outros. Não tem exatamente certo e errado, tudo isso vai depender do objetivo de sua aplicação. No entanto, na grande maioria dos casos você vai usar **JSON**, pois é o formato mais utilizado e mais requisitado, e com isso você vai atender o maior número de pessoas possível.

### 2. Usar substantivos em vez de verbos para nomear os endpoints

No REST estamos tratando de recursos (ou coleções de recursos) e as ações sobre eles já são pré-definidas com os métodos HTTP. Portanto não faz sentido fazer um *endpoint* chamado “*addUser*” ou “*deleteUser*”, por exemplo. É muito melhor nomearmos como “*users*” e aplicarmos nesse *endpoint *os métodos GET, POST, DELETE etc., estes sim, verbos.

### 3. Nomear as collections usando plural

Se um *endpoint *da sua API lida com uma lista de usuários, por exemplo, devemos chamá-lo de “*users*” em vez de “*user*”. Se uma pessoa quiser obter informações sobre o usuário número 80 da lista de usuários, faz muito mais sentido usar um “*users/80*” em vez de “*user/80*”.

### 4. Usar nesting em recursos para explicitar as relações hierárquicas

Quando dois recursos estão relacionados, podemos estabelecer uma hierarquia na hora de estruturar um endpoint. No caso de uma API de produtos, por exemplo, poderíamos ter algo como “*/users/32/products*”, indicando a lista de produtos que têm relação com o usuário número 32.

Mas há uma forma diferente de se obter um resultado semelhante: o filtro. Falaremos disso mais à frente.

### 5. Fazer tratamento de erro e fornecer códigos específicos de resposta

É bom enviarmos ao usuário da API informações com um maior grau de detalhamento, principalmente em casos de erro. Há uma <a href="https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status" rel="noreferrer noopener" target="_blank">lista enorme</a> de códigos de status de respostas HTTP e não devemos ter medo de usá-los — e, de preferência, com uma mensagem explicando o motivo do erro para o usuário.

### 6. Usar filtros, ordenação e paginação

Aqui é onde estabelecemos parâmetros de *query *que auxiliam o cliente nas consultas, buscando algum conteúdo específico, em alguma ordem específica e numa quantidade específica. Por exemplo:

users?name=Sherlock&sort=birth_date:asc&limit=10

Nesse caso, com um GET buscaríamos usuários de nome Sherlock, ordenados pela data de nascimento de forma ascendente e com limitação de 10 usuários.

### 7. Fazer versionamento

Para continuarmos fazendo mudanças, adições e outras coisas em nossa API sem que isso prejudique clientes, é bom trabalharmos com versões. Desse modo, caso alguma alteração seja incompatível com a versão usada por alguns clientes, eles não serão afetados.

### 8. Fazer a documentação da API

Para que as pessoas entendam formal e corretamente o que é a API, para que ela serve e como utilizá-la da maneira adequada, convém fazermos uma documentação com toda essa informação. Isso servirá tanto para clientes quanto para outros desenvolvedores.

Essa documentação deverá prover informações sobre os *endpoints *e os métodos disponíveis, possíveis códigos de resposta, autorizações, entre outras coisas — preferencialmente com exemplos.

### 9. Usar SSL/TLS

Por questões de segurança e de consistência dos dados devemos utilizar esse <a href="https://pt.wikipedia.org/wiki/Transport_Layer_Security" rel="noreferrer noopener" target="_blank">protocolo criptográfico</a>. Nesse caso, o endereço fica com “*https://*” em vez de “*http://*”.

<div class="wp-block-kadence-spacer aligncenter kt-block-spacer-877_7fbb60-b0">

<div class="kt-block-spacer kt-block-spacer-halign-center">

------------------------------------------------------------------------

</div>

</div>

O assunto é importante e tem muita coisa para ser dita. O que eu fiz aqui foi apenas dar uma resumida nesses pontos, sem muitos detalhes. Há muito material disponível sobre isso na internet (principalmente em inglês), mas espero ter contribuído pelo menos um pouquinho para a comunidade.

