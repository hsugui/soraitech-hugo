---
title: "Java Collections"
date: "2025-08-18T11:26:33Z"
slug: "java-collections"
url: "/java-collections/"
categories: ["Portfolio", "Português"]
tags: ["collections", "java", "oop", "programacao"]
---

Este é o material teórico utilizado nas aulas de **Java** que eu ministrei aos meus colegas de trabalho em 2021-2022. O material original está em *slides* de Power Point, por isso o conteúdo está basicamente todo em *bullet points*.

O objetivo do treinamento foi reforçar a compreensão dos fundamentos de Java por meio de aprendizado prático e aplicado.

Se você está começando em Java e Orientação a Objetos, dê uma olhada no post <a href="https://soraitech.com/orientacao-a-objetos/" target="_blank" rel="noreferrer noopener">Orientação a Objetos</a>, que é basicamente um "resumão" de tudo o que é importante na Programação Orientada a Objetos.

Você pode encontrar a parte prática (código e exercícios) no post <a href="https://soraitech.com/java-object-oriented-programming/" target="_blank" rel="noreferrer noopener">Java &amp; Object-Oriented Programming</a>.

<div class="wp-block-ultimate-post-table-of-content ultp-block-805b49">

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

- [O que são Collections?](#O_que_são_Collections?)
  - [Hierarquia das Collections](#Hierarquia_das_Collections)
    - [ArrayList](#ArrayList)
- [Map Interface](#Map_Interface)
  - [Hierarquia dos Maps](#Hierarquia_dos_Maps)
    - [HashMap](#HashMap)
- [Generics](#Generics)
- [Fontes](#Fontes)

</div>

</div>

</div>

</div>

## O que são Collections?

Em Java, **Collection** é um framework que fornece uma arquitetura para **armazenar e manipular um determinado grupo de objetos**. Uma *Collection* representa uma unidade de objetos, ou seja, um **grupo**.

Por meio das *Collections*, nós podemos realizar operações em dados, tais como busca, ordenação, inserção, manipulação e exclusão.

O framework fornece muitas **interfaces** (*Set*, *List*, *Queue*, *Deque*) e **classes** (*ArrayList*, *Vector*, *LinkedList*, *PriorityQueue*, *HashSet*, *LinkedHashSet*, *TreeSet*).

### Hierarquia das Collections

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2025/08/image-9.png" class="wp-image-1928" />
</figure>

#### ArrayList

*ArrayList* é a classe mais usada para lidar com listas – mas não significa que é sempre a melhor.

Principais ações:

- adicionar, remover e acessar elementos na lista;
- ordenar e percorrer a lista (existe uma inovação interessante no <a href="https://soraitech.com/inovacoes-do-java-8/" target="_blank" rel="noreferrer noopener">Java 8</a>),
- verificar se a lista está vazia ou contém determinado elemento (e obter seu *index*),
- obter o tamanho da lista,
- transformar a lista em *Array*.

Muito se fala sobre a diferença entre os diversos tipos de lista. Uma das comparações mais comuns é entre *ArrayList* e *LinkedList*. A diferença é basicamente a performance, e uma pode ser melhor do que a outra, dependendo do caso.

<div class="wp-block-kadence-column kadence-column1925_8d6346-73">

<div class="kt-inside-inner-col">

ArrayList Vantagem: fazer buscas de maneira muito eficiente, como invocar o método get(). Desvantagem: inserir um novo elemento no início (pois todos os elementos que estão no começo da lista terão de se mover para a próxima posição).

</div>

</div>

<div class="wp-block-kadence-column kadence-column1925_ccb6f5-4f">

<div class="kt-inside-inner-col">

LinkedList Vantagem: bastante rápida para adicionar e remover elementos no início da lista. Desvantagem: lento para acessar um determinado elemento, pois a implementação precisará percorrer todos os elementos.

</div>

</div>

## Map Interface

A interface **Map** faz parte do framework de Collections, mas não herda a interface de **Collection**.

Um Map contém **valores** com base em uma **chave**, ou seja, **par de chave (key) e valor (value)**.

Cada par de chave e valor é conhecido como uma entrada (**entry**).

Um Map contém **chaves únicas** (não podem se repetir).

Um Map será útil quando você precisar buscar, atualizar ou excluir elementos com base em uma chave.

### Hierarquia dos Maps

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2025/08/image-10.png" class="wp-image-1929" />
</figure>

Para implementar um Map, existem duas **interfaces** (*Map* e *SortedMap*) e três **classes** (*HashMap*, *LinkedHashMap* e *TreeMap*).

Um mapa **não permite chaves duplicadas**, mas **podemos ter valores duplicados**.

*HashMap* e *LinkedHashMap* permitem chaves e valores nulos, mas *TreeMap* não permite nenhuma chave ou valor nulo.

Para percorrer um Map, podemos convertê-lo em Set (métodos `keySet()` e `entrySet()`), ou usar o método `forEach()`, do <a href="https://soraitech.com/inovacoes-do-java-8/" target="_blank" rel="noreferrer noopener">Java 8</a>.

#### HashMap

Principais ações:

- verificar se o mapa tem determinada chave, valor, ou se está vazio,
- percorrer o mapa,
- buscar valores,
- atribuir chave a valor,
- remover elementos,
- obter tamanho.

## Generics

Os **Generics** em Java são tipos parametrizados. A ideia é permitir que tipos (*Integer*, *String*, *Boolean*,etc., e *tipos criados pelo desenvolvedor*) sejam um parâmetro para métodos, classes e interfaces.

Usando *Generics*, é possível criar classes que trabalham com diferentes tipos de dados – e eles são muito utilizados em Collections.

Utiliza-se `<>` para especificar tipos de parâmetros na criação de classes genéricas.

No parâmetro, **não podemos usar tipos primitivos**.

Para criar objetos de uma classe genérica, usamos a seguinte sintaxe:

```wp-block-code
TipoBase <Tipo> obj = new TipoBase<>()
```

## Fontes

- <a href="https://docs.oracle.com/javase/8/docs/api/java/util/ArrayList.html" target="_blank" rel="noreferrer noopener">Oracle (ArrayList)</a>
- <a href="https://docs.oracle.com/javase/8/docs/api/java/util/HashMap.html" target="_blank" rel="noreferrer noopener">Oracle (HashMap)</a>
- <a href="https://www.geeksforgeeks.org/generics-in-java/" target="_blank" rel="noreferrer noopener">GeeksforGeeks</a>
- <a href="https://www.javaguides.net/2018/08/collections-framework-the-map-interface.html" target="_blank" rel="noreferrer noopener">Java Guides</a>

------------------------------------------------------------------------

Leitura recomendada: <a href="https://soraitech.com/inovacoes-do-java-8/" target="_blank" rel="noreferrer noopener">Inovações do Java 8</a>.
