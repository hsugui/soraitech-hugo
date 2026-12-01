---
title: "Inovações do Java 8"
date: "2025-08-18T12:50:08Z"
slug: "inovacoes-do-java-8"
featureimage: "sorai-covers/2025/08/Java8-1.png"
url: "/inovacoes-do-java-8/"
categories: ["Portfolio", "Português"]
tags: ["java", "java8", "oop"]
---

Este é o material teórico utilizado nas aulas de **Java** que eu ministrei aos meus colegas de trabalho em 2021-2022. O material original está em *slides* de Power Point, por isso o conteúdo está basicamente todo em *bullet points*.

O objetivo do treinamento foi reforçar a compreensão dos fundamentos de Java 8 por meio de aprendizado prático e aplicado.

Você pode encontrar a parte prática (código e exercícios) no post <a href="https://soraitech.com/java-8-innovations/" target="_blank" rel="noreferrer noopener">Java 8 Innovations</a>.

{{< imported-toc "Índice" >}}
- [Java 8: um marco na história do Java](#Java_8:_um_marco_na_história_do_Java)
  - [O que mudou?](#O_que_mudou?)
  - [Por que mudou?](#Por_que_mudou?)
  - [Programação funcional](#Programação_funcional)
- [Principais adições](#Principais_adições)
  - [Lambdas](#Lambdas)
  - [Method reference](#Method_reference)
  - [Functional interfaces](#Functional_interfaces)
  - [Streams](#Streams)
  - [Optional](#Optional)
  - [Date & Time](#Date_amp;_Time)
{{< /imported-toc >}}

## Java 8: um marco na história do Java {legacyAnchor="Java_8:_um_marco_na_história_do_Java"}

O Java 8 é considerado um marco histórico na linguagem Java, talvez o maior desde o lançamento original.

Ele revolucionou a forma como se programa em Java, tanto no estilo de código quanto na performance e no ecossistema.

### O que mudou? {legacyAnchor="O_que_mudou?"}

- Lançado em março de 2014.
- Introdução do paradigma funcional (programação funcional):
  - Java não é uma linguagem funcional, mas passou a utilizar alguns de seus recursos.
- Incrementos em APIs internas, novas APIs, bibliotecas, mudança na JVM (compilador).

### Por que mudou? {legacyAnchor="Por_que_mudou?"}

- Java é uma linguagem mais antiga.
- Era bastante popular, mas perdeu popularidade com surgimento de novas linguagens.
- Introduziram novos recursos para fazer a linguagem voltar a ganhar popularidade.

### Programação funcional {legacyAnchor="Programação_funcional"}

- É o processo de construir software através de composição de funções puras, evitando compartilhamento de estados, dados mutáveis e efeitos colaterais.
- Proporciona mais dinamismo.
- Torna o código mais legível, mais simples, menos verborrágico.
- Proporciona ganho de performance.
- Exemplos de uso: iterar, filtrar e alterar dados em apenas uma linha, e ainda conseguir atribuir isso a uma variável, por meio de **expressões lambda**.

## Principais adições {legacyAnchor="Principais_adições"}

<div class="wp-block-kadence-column kadence-column1935_0023b2-e7">

<div class="kt-inside-inner-col">

Lambda expressions

</div>

</div>

<div class="wp-block-kadence-column kadence-column1935_ddd264-ae">

<div class="kt-inside-inner-col">

Method references

</div>

</div>

<div class="wp-block-kadence-column kadence-column1935_590ce3-ff">

<div class="kt-inside-inner-col">

Functional interfaces

</div>

</div>

<div class="wp-block-kadence-column kadence-column1935_890160-0d">

<div class="kt-inside-inner-col">

Collections (Optional, streams)

</div>

</div>

<div class="wp-block-kadence-column kadence-column1935_aaf59f-43">

<div class="kt-inside-inner-col">

Date & Time

</div>

</div>

### Lambdas {legacyAnchor="Lambdas"}

- Diminuem a quantidade de código
- São usados em classes anônimas
  - classes anônimas são um tipo especial de *inner class* que não possuem nome
  - são usadas, em geral, para fornecer rapidamente uma implementação de uma interface ou para estender uma classe, normalmente quando essa implementação será utilizada apenas uma única vez

**Antes do Java 8 (classe anônima**)**:**

```wp-block-code
Runnable r = new Runnable() {
    @Override
    public void run() {
        System.out.println("Rodando!");
    }
};
r.run();
```

**Depois do Java 8 (lambda**)**:**

```wp-block-code
Runnable r = () -> System.out.println("Rodando!");
r.run();
```

### Method reference {legacyAnchor="Method_reference"}

- Acessa um método que já existe dentro da classe
- Sintaxe enxuta, com double colon

**Antes do Java 8 (loop tradicional):**

```wp-block-code
List<String> list = Arrays.asList("Ana", "Bruno", "Carlos");

for (String s : list) {
    System.out.println(s);
}
```

**Depois do Java 8 (method reference):**

```wp-block-code
List<String> list = Arrays.asList("Ana", "Bruno", "Carlos");

list.forEach(System.out::println);
```

### Functional interfaces {legacyAnchor="Functional_interfaces"}

- Interface que contém somente um método que seja abstrato
- SAM (Single Abstract Method)
- Foram criadas para dar suporte às **expressões lambda** e **method references**

**Antes do Java 8 (classe anônima):**

```wp-block-code
interface CheckString {
    boolean test(String s);
}

CheckString startsWithA = new CheckString() {
    @Override
    public boolean test(String s) {
        return s.startsWith("A");
    }
};

System.out.println(startsWithA.test("Apple"));
```

**Depois do Java 8 (lambda):**

```wp-block-code
Predicate<String> startsWithA = s -> s.startsWith("A");
System.out.println(startsWithA.test("Apple"));
```

### Streams {legacyAnchor="Streams"}

- Fluxo de dados
- Operações intermediárias
- Operações finais

**Antes do Java 8(loop tradicional):**

```wp-block-code
List<String> names = Arrays.asList("Ana", "Bruno", "Carlos");
List<String> filtered = new ArrayList<>();

for (String name : names) {
    if (name.startsWith("A")) {
        filtered.add(name);
    }
}
System.out.println(filtered);
```

**Depois do Java 8 (Streams):**

```wp-block-code
List<String> names = Arrays.asList("Ana", "Bruno", "Carlos");

List<String> filtered = names.stream()
                             .filter(n -> n.startsWith("A"))
                             .toList();

System.out.println(filtered);
```

### Optional {legacyAnchor="Optional"}

- Lida com valores que podem ser null

**Antes do Java 8 (checando null manualmente):**

```wp-block-code
String name = getName(); // pode ser null

if (name != null) {
    System.out.println(name.toUpperCase());
} else {
    System.out.println("Nome vazio");
}
```

**Depois do Java 8 (Optional):**

```wp-block-code
Optional<String> name = getNameOptional();

name.map(String::toUpperCase)
    .ifPresentOrElse(
        System.out::println,
        () -> System.out.println("Nome vazio")
    );
```

### Date & Time {legacyAnchor="Date_amp;_Time"}

- Facilitou muito o trabalho com datas e com tempo
- Tem muitos métodos estáticos dentro das classes da API

**Antes do Java 8 (java.util.Date / Calendar):**

```wp-block-code
Calendar cal = Calendar.getInstance();
cal.set(2023, Calendar.DECEMBER, 25);
Date date = cal.getTime();
System.out.println(date);
```

**Depois do Java 8 (java.time):**

```wp-block-code
LocalDate date = LocalDate.of(2023, 12, 25);
System.out.println(date);
```

------------------------------------------------------------------------

Leitura recomendada: <a href="https://soraitech.com/java-collections/" target="_blank" rel="noreferrer noopener">Java Collections</a>.
