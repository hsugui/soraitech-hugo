---
title: "API REST com Java e Spring Boot (Parte 4)"
date: "2023-11-02T18:54:07Z"
slug: "api-rest-com-java-e-spring-boot-parte-4"
url: "/api-rest-com-java-e-spring-boot-parte-4/"
categories: ["Articles", "Português"]
tags: ["como fazer", "java", "rest", "spring", "tecnologia"]
---

#### Um passo a passo para você aprender a fazer uma API REST com Java e Spring Boot do começo ao fim — Parte 4: Métodos PUT e DELETE

<div class="wp-block-ultimate-post-table-of-content ultp-block-9bb079">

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

- [Método PUT](#Método_PUT)
- [Método DELETE](#Método_DELETE)

</div>

</div>

</div>

</div>

<div class="wp-block-kadence-spacer aligncenter kt-block-spacer-1487_053738-7c">

<div class="kt-block-spacer kt-block-spacer-halign-center">

------------------------------------------------------------------------

</div>

</div>

Esta é a parte 4 da série ***API REST com Java e Spring Boot***. Se você chegou direto aqui, comece pela <a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-1/" target="_blank" rel="noreferrer noopener">parte 1</a>.

A fim de termos um CRUD completo, nesta parte faremos a implementação do “U” —u*pdate* (atualizar) — e do “D” — *delete* (remover).

Tal como fizemos com o *Create* (criar) e com o *Read* (ler), a implementação aqui também é bastante simples. Como já explicamos o que é um DTO e como se dá a transferência dos dados entre as camadas (*controller*, *service* e* repository*), vamos nos reter aqui à criação dos métodos no Service e como eles serão chamados no Controller.

## Método PUT

Na classe UserService, vamos chamar o nosso método de atualização de *updateById*, que retorna um UserDto. Ele recebe como parâmetros um UserUpdateForm e o id. Precisamos de um novo DTO, específico para o *update*, pois nossa aplicação permitirá que o usuário modifique apenas seu nome e seu e-mail, mas não seu CPF e nem sua data de nascimento.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-16.jpg" class="wp-image-1489" alt="Método updateById na classe UserService" />
<figcaption aria-hidden="true">Método updateById na classe UserService</figcaption>
</figure>

Desse modo, criamos então a classe UserUpdateForm com apenas os atributos necessários e as anotações do Lombok e da Validation.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-17.jpg" class="wp-image-1490" alt="Classe UserUpdateForm" />
<figcaption aria-hidden="true">Classe UserUpdateForm</figcaption>
</figure>

Voltando à classe de serviço, vemos que o método *updateById* primeiramente realiza algumas verificações e coloca os novos valores aos atributos a serem alterados. Depois, com o mesmo método *save* do Repository — o qual já usamos no método *createUser* — salvamos os dados no banco e retornamos o UserDto atualizado.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-18.jpg" class="wp-image-1491" alt="Método updateById na classe UserController" />
<figcaption aria-hidden="true">Método updateById na classe UserController</figcaption>
</figure>

Por fim, na classe do Controller basta utilizarmos a anotação @PutMapping sobre o método e passar como parâmetro o caminho. Esse método, também chamado de *updateById*, recebe os mesmos parâmetros que vimos no Service, porém agora com o @RequestBody e o @PathVariable, que já foram explicados anteriormente. Depois só precisamos retornar o UserDto que foi criado, utilizando para isso o userService.

## Método DELETE

Remover um usuário é bastante simples. Como não adicionaremos informação no banco, não precisamos criar um novo DTO. Para deletar um usuário com base em seu id, basta utilizarmos o método *existsById* (para verificar se o id passado existe) e então remover o objeto que possui esse id com o método *deleteById*. Ambos os métodos já vêm prontos do Repository.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-19.jpg" class="wp-image-1492" alt="Método deleteById na classe UserService" />
<figcaption aria-hidden="true">Método deleteById na classe UserService</figcaption>
</figure>

Feito isso, é só criarmos o nosso método *deleteById* do Service em nosso Controller e passar o id como parâmetro. Não podemos esquecer da anotação @DeleteMapping com o caminho e a @PathVariable no parâmetro.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2023/11/image-1-20.jpg" class="wp-image-1493" alt="Método deleteById na classe UserController" />
<figcaption aria-hidden="true">Método deleteById na classe UserController</figcaption>
</figure>

Pronto. Fazendo esses pequenos ajustes, já temos agora o nosso CRUD completo. Podemos criar um novo usuário no banco de dados, podemos resgatar os dados e ler as informações, podemos atualizar os dados e, por fim, podemos remover usuários com base no id.

É claro que seria possível fazer muitas melhorias no código, deixá-lo mais limpo e até com lógicas mais bem elaboradas e interações melhores com o cliente. Mas para nossos objetivos aqui, isso já está de bom tamanho.

Na próxima etapa, <a href="https://soraitech.com/api-rest-com-java-e-spring-boot-parte-5" target="_blank" rel="noreferrer noopener">Parte 5</a>, faremos os testes de todos os métodos no Postman.

Você pode ver o código completo no <a href="https://github.com/hsugui/rest-api-example" target="_blank" rel="noreferrer noopener">GitHub</a>.

------------------------------------------------------------------------

Está entrando no mundo da programação? Uma boa dica para iniciar seus estudos são os livros <a href="https://amzn.to/3YzB2KB" target="_blank" rel="noreferrer noopener">Lógica de Programação – JavaScript e HTML</a> e <a href="https://amzn.to/44apaQB" target="_blank" rel="noreferrer noopener">Entendendo Algoritmos – guia ilustrado</a>.

Está interessado em consumir uma API externa? Veja o artigo <a href="https://soraitech.com/consumindo-api-com-java-spring-boot-e-gradle/" target="_blank" rel="noreferrer noopener">Consumindo API com Java, Spring Boot e Gradle</a>.

Quer saber mais sobre APIs REST? Leia nosso artigo sobre as [9 melhores práticas](https://soraitech.com/as-9-melhores-praticas-para-uma-api-rest/)!
