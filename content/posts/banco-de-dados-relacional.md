---
title: "Banco de Dados Relacional"
date: "2025-08-18T16:37:11Z"
slug: "banco-de-dados-relacional"
url: "/banco-de-dados-relacional/"
categories: ["Portfolio", "Português"]
tags: ["banco de dados", "relational database", "sgbd", "sql"]
---

Este é o material teórico utilizado nas aulas de **Banco de Dados** que eu ministrei aos meus colegas de trabalho em 2021-2022. O material original está em *slides* de Power Point, por isso o conteúdo está basicamente todo em *bullet points*.

O objetivo do treinamento foi reforçar a compreensão dos fundamentos de **Banco de Dados Relacional** por meio de aprendizado prático e aplicado.

<div class="wp-block-ultimate-post-table-of-content ultp-block-506cf4">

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

- [O que é um banco de dados relacional?](#O_que_é_um_banco_de_dados_relacional?)
  - [SGBD (Sistema de Gerenciamento de Banco de Dados)](#SGBD_Sistema_de_Gerenciamento_de_Banco_de_Dados)
- [Modelagem](#Modelagem)
  - [Modelo Conceitual](#Modelo_Conceitual)
  - [Modelo Lógico](#Modelo_Lógico)
  - [Modelo Físico](#Modelo_Físico)
- [Relacionamentos entre entidades e cardinalidade](#Relacionamentos_entre_entidades_e_cardinalidade)
  - [Relacionamento 1:1 (One-to-One)](#Relacionamento_1:1_One-to-One)
  - [Relacionamentos 1:n (One to Many) e n:1 (Many to One)](#Relacionamentos_1:n_One_to_Many_e_n:1_Many_to_One)
  - [Relacionamento n:n (Many to Many)](#Relacionamento_n:n_Many_to_Many)
- [Restrições e tipos de chaves (Key Constraints)](#Restrições_e_tipos_de_chaves_Key_Constraints)
- [Tipos de dados](#Tipos_de_dados)
- [SQL (Structured Query Language)](#SQL_Structured_Query_Language)
  - [Cláusulas](#Cláusulas)
  - [Operadores](#Operadores)
  - [Funções](#Funções)
  - [Juntando tabelas (JOIN e UNION)](#Juntando_tabelas_JOIN_e_UNION)
    - [Tipos de JOIN](#Tipos_de_JOIN)
- [Fontes](#Fontes)

</div>

</div>

</div>

</div>

## O que é um banco de dados relacional?

**Segundo a Oracle:**

- Um *banco de dados relacional* é um tipo de banco de dados que armazena e fornece acesso a pontos de dados relacionados entre si.
- Bancos de dados relacionais são baseados no modelo relacional, uma maneira intuitiva e direta de representar dados em tabelas.
- Em um banco de dados relacional, cada linha na tabela é um registro com um ID exclusivo chamado *chave*.
- As colunas da tabela contêm atributos dos dados e cada registro geralmente tem um valor para cada atributo, facilitando o estabelecimento das relações entre os pontos de dados.

### SGBD (Sistema de Gerenciamento de Banco de Dados)

Um banco de dados é geralmente controlado por um **sistema de gerenciamento de banco de dados** (SGBD) – ou Data Base Management System (DBMS), em inglês.

Um SGBD serve como uma interface entre o banco de dados e seus usuários finais ou programas, permitindo que os usuários recuperem, atualizem e gerenciem como as informações são organizadas e otimizadas.

<figure class="wp-block-image aligncenter size-large">
<img src="/wp-content/uploads/2025/08/image-12-1024x466.jpg" class="wp-image-1962" />
<figcaption>Exemplos de SGBDs</figcaption>
</figure>

## Modelagem

A modelagem de dados é o processo de criação de um modelo de dados para que os dados sejam armazenados em um banco de dados. Esse modelo de dados é uma **representação conceitual** de objetos de dados, associações entre diferentes objetos de dados e as regras.

O modelo de dados é definido como um **modelo abstrato** que organiza a descrição dos dados, a semântica dos dados e as restrições de consistência dos dados. O modelo de dados enfatiza quais dados são necessários e como eles devem ser organizados, em vez de quais operações serão executadas nos dados.

### Modelo Conceitual

Este modelo define **O QUE** o sistema contém. Este modelo geralmente é criado pelas partes interessadas (*stakeholders*) de negócios e pelos arquitetos de dados. O objetivo é organizar, delimitar e definir conceitos e regras de negócios.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2025/08/image-11.png" class="wp-image-1963" />
</figure>

### Modelo Lógico

Este modelo define **COMO** o sistema deve ser implementado, independentemente do SGBD. Este modelo é normalmente criado por arquitetos de dados e analistas de negócios. O objetivo é desenvolver o mapa técnico de regras e estruturas de dados.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2025/08/image-12.png" class="wp-image-1964" />
</figure>

### Modelo Físico

Este modelo descreve **COMO** o sistema será implementado usando um **SGBD específico**. Este modelo normalmente é criado pelo DBA (administrador do banco de dados) e desenvolvedores. O objetivo é a implementação real do banco de dados.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2025/08/image-13.png" class="wp-image-1965" />
</figure>

## Relacionamentos entre entidades e cardinalidade

### Relacionamento 1:1 (One-to-One)

No relacionamento Um-para-Um, **um registro da primeira tabela será vinculado a zero ou a um registro de outra tabela**.

Por exemplo, cada funcionário na tabela *Employee* terá uma linha correspondente na tabela *EmployeeDetails*, que armazena os detalhes atuais do passaporte desse funcionário específico.

Assim, cada funcionário terá zero ou um registro na tabela *EmployeeDetails*.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2025/08/image-14.png" class="wp-image-1967" />
</figure>

A coluna `EmployeeID `é a **chave primária** (*Employee*) e **chave primária e estrangeira** (*EmployeeDetails*). **Isso forma uma relação zero (pois é opcional) ou um-para-um**.

### Relacionamentos 1:n (One to Many) e n:1 (Many to One)

Um-para-Muitos é o relacionamento mais comum usado entre tabelas. **Um único registro de uma tabela pode ser vinculado a zero ou mais linhas em outra tabela**.

Por exemplo, a tabela *Employee* armazena registros de funcionários em que `EmployeeID `é a chave primária. A tabela *Address* contém os endereços dos funcionários onde `AddressID `é uma chave primária e `EmployeeID `é uma chave estrangeira.

Cada funcionário terá um registro na tabela *Employee*. Cada funcionário pode ter vários endereços, como endereço residencial, endereço do escritório, endereço permanente, etc.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2025/08/image-15.png" class="wp-image-1968" />
</figure>

As tabelas *Employee* e *Address* são vinculadas pela coluna de chave `EmployeeID`. É uma chave estrangeira na tabela de endereços vinculada à chave primária `EmployeeID `na tabela de funcionários. Assim, um registro da tabela *Employee* pode apontar para vários registros na tabela *Address*. **Esse é um relacionamento de um para muitos**.

### Relacionamento n:n (Many to Many)

O relacionamento Muitos-para-Muitos permite relacionar **cada linha em uma tabela a muitas linhas em outra tabela e vice-versa**.

Por exemplo, um funcionário na tabela *Employee* pode ter várias *skills* da tabela *EmployeeSkill* e também uma *skill* pode ser associada a um ou mais funcionários.

A figura a seguir demonstra a relação muitos-para-muitos entre a tabela *Employee* e *SkillDescription* usando a tabela de junção *EmployeeSkill*.

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2025/08/image-16.png" class="wp-image-1969" />
</figure>

Cada funcionário na tabela *Employee* pode ter uma ou várias *skills*. Da mesma forma, uma *skill* na tabela *SkillDescription* pode ser vinculada a muitos funcionários. **Isso cria uma relação de muitos para muitos**.

No exemplo, *EmployeeSkill* é a tabela de junção que contém as colunas de chave estrangeira `EmployeeID` e `SkillID `para formar uma relação muitos-para-muitos entre a tabela *Employee* e *SkillDescription*.

Individualmente, *Employee* e *EmployeeSkill* têm uma relação um-para-muitos e as tabelas *SkillDescription* e *EmployeeSkill* têm uma relação um-para-muitos. Mas, eles formam uma relação muitos-para-muitos usando uma tabela intermediária *EmployeeSkill*.

## Restrições e tipos de chaves (Key Constraints)

- **PK**: chave primária (Primary Key):
  - Uma chave primária é usada para garantir que os dados na coluna específica sejam exclusivos. É uma coluna que não pode ter valores NULL. Seus valores podem ser gerados automaticamente de acordo com uma sequência definida.
- **FK**: chave estrangeira (Foreign Key)
  - Uma chave estrangeira é uma coluna que fornece uma conexão entre os dados de duas tabelas. É uma coluna que faz referência a uma coluna (geralmente a chave primária) de outra tabela. Uma tabela pode ter várias FK.
- **Chave primária composta** (Composite Primary Key)
  - Uma chave primária com dois ou mais atributos é chamada de chave composta. É uma combinação de duas ou mais colunas.
- **UK**: chave única (Unique Key)
  - Uma chave única é uma coluna que identifica de forma exclusiva um registro em uma tabela. UK aceita NULL.

## Tipos de dados

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2025/08/image-17.jpg" class="wp-image-1971" />
</figure>

Os nomes podem mudar, dependendo do SGBD utilizado.

## SQL (Structured Query Language)

SQL é uma linguagem projetada para a recuperação e o gerenciamento de dados em um banco de dados relacional. A SQL compreende alguns subconjuntos de comandos:

- **DML** (Data Manipulation Language): **manipulação de dados**
  - incluir, alterar e excluir dados presentes em registros (INSERT, UPDATE e DELETE)
- **DDL** (Data Definition Language): **definição de dados**
  - criar, derrubar e alterar tabelas e elementos associados (CREATE, DROP, ALTER)
- **DQL** (Data Query Language): **consulta de dados**
  - consultar registros em uma ou mais tabelas (SELECT)

### Cláusulas

As cláusulas são condições de modificação utilizadas para definir os dados que deseja selecionar ou modificar em uma consulta:

- **FROM** – Utilizada para especificar a tabela, que se vai selecionar os registros.
- **WHERE** – Utilizada para especificar as condições que devem reunir os registros que serão selecionados.
- **GROUP BY** – Utilizada para separar os registros selecionados em grupos específicos.
- **HAVING** – Utilizada para expressar a condição que deve satisfazer cada grupo.
- **ORDER BY** – Utilizada para ordenar os registros selecionados com uma ordem especifica.
- **DISTINCT** – Utilizada para selecionar dados sem repetição.
- **UNION** – Combina os resultados de duas consultas SQL em uma única tabela para todas as linhas correspondentes.

### Operadores

- **AND** – E lógico. Avalia as condições e devolve um valor verdadeiro caso ambos sejam corretos.
- **OR** – OU lógico. Avalia as condições e devolve um valor verdadeiro se algum for correto.
- **NOT** – Negação lógica. Devolve o valor contrário da expressão.
- **BETWEEN** – Utilizado para especificar valores dentro de um intervalo fechado.
- **LIKE** – Utilizado na comparação de um modelo e para especificar registros de um banco de dados. `LIKE` + extensão `%` significa buscar todos resultados com o mesmo início da extensão.
- **IN** - Utilizado para verificar se o valor procurado está dentro de uma lista. Ex.: `valor IN (1,2,3,4)`.

<figure class="wp-block-table alignwide">
<table class="has-fixed-layout">
<tbody>
<tr>
<td class="has-text-align-center" data-align="center"><strong>&lt;</strong></td>
<td class="has-text-align-center" data-align="center">Menor</td>
</tr>
<tr>
<td class="has-text-align-center" data-align="center"><strong>&gt;</strong></td>
<td class="has-text-align-center" data-align="center">Maior</td>
</tr>
<tr>
<td class="has-text-align-center" data-align="center"><strong>&lt;=</strong></td>
<td class="has-text-align-center" data-align="center">Menor ou igual</td>
</tr>
<tr>
<td class="has-text-align-center" data-align="center"><strong>&gt;=</strong></td>
<td class="has-text-align-center" data-align="center">Maior ou igual</td>
</tr>
<tr>
<td class="has-text-align-center" data-align="center"><strong>=</strong></td>
<td class="has-text-align-center" data-align="center">Igual</td>
</tr>
<tr>
<td class="has-text-align-center" data-align="center"><strong>&lt;&gt;</strong></td>
<td class="has-text-align-center" data-align="center">Diferente</td>
</tr>
</tbody>
</table>
</figure>

### Funções

As funções mais comuns são:

- COUNT, SUM
- AVG, MIN, MAX
- ROWNUM
- LOWER, UPPER
- TRIM
- SYSDATE

Todas as funções listadas por categoria: <a href="https://www.techonthenet.com/oracle/functions/index.php" target="_blank" rel="noreferrer noopener">Oracle Functions</a>.

### Juntando tabelas (JOIN e UNION)

<figure class="wp-block-table aligncenter is-style-stripes">
<table class="has-theme-palette-7-background-color has-background has-border-color has-theme-palette-2-border-color has-fixed-layout" style="border-width:1px">
<thead>
<tr>
<th>JOIN</th>
<th>UNION</th>
</tr>
</thead>
<tbody>
<tr>
<td>Junta dados de várias tabelas com base em uma condição de correspondência entre elas.</td>
<td>Associa o conjunto de resultados de dois ou mais SELECTs.</td>
</tr>
<tr>
<td>Junta os dados em novas colunas.</td>
<td>Junta os dados em novas linhas.</td>
</tr>
<tr>
<td>O número de colunas selecionadas de cada tabela pode não ser o mesmo.</td>
<td>O número de colunas selecionadas de cada tabela deve ser o mesmo.</td>
</tr>
<tr>
<td>Os tipos de dados das colunas correspondentes selecionadas de cada tabela podem ser diferentes.</td>
<td>Os tipos de dados das colunas correspondentes selecionadas de cada tabela devem ser os mesmos.</td>
</tr>
<tr>
<td>Pode não retornar colunas distintas.</td>
<td>Retorna linhas distintas.</td>
</tr>
</tbody>
</table>
</figure>

#### Tipos de JOIN

<figure class="wp-block-image aligncenter size-full">
<img src="/wp-content/uploads/2025/08/image-17-1.jpg" class="wp-image-1974" />
</figure>

## Fontes

- <a href="https://www.oracle.com/br/database/what-is-a-relational-database/" target="_blank" rel="noreferrer noopener">Oracle (O que é um Banco de Dados Relacional?)</a>
- <a href="https://www.oracle.com/br/database/what-is-database/" target="_blank" rel="noreferrer noopener">Oracle (O que é um banco de dados?)</a>
- <a href="https://www.guru99.com/data-modelling-conceptual-logical.html" target="_blank" rel="noreferrer noopener">Guru99 (What is Data Modelling?)</a>
- <a href="https://www.vertabelo.com/blog/conceptual-logical-physical-data-model/" target="_blank" rel="noreferrer noopener">Vertabelo (What Are Conceptual, Logical, and Physical Data Models?)</a>
- <a href="https://www.tutorialsteacher.com/sqlserver/tables-relations#one-to-one-relation" target="_blank" rel="noreferrer noopener">TutorialsTeacher (Tables Relations in SQL Server)</a>
- <a href="https://www.geeksforgeeks.org/difference-between-primary-key-and-foreign-key/" target="_blank" rel="noreferrer noopener">GeeksforGeeks (Difference between Primary Key and Foreign Key)</a>
- <a href="https://pt.wikipedia.org/wiki/SQL" target="_blank" rel="noreferrer noopener">Wikipedia (SQL)</a>
- <a href="https://www.techonthenet.com/oracle/functions/index.php" target="_blank" rel="noreferrer noopener">Tech on the Net (Oracle Functions)</a>
- <a href="https://www.geeksforgeeks.org/difference-between-join-and-union-in-sql/" target="_blank" rel="noreferrer noopener">GeeksforGeeks (Difference between JOIN and UNION in SQL)</a>
