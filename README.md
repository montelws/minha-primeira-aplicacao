# Minha Primeira Aplicação React

## Sobre o projeto

Este projeto foi desenvolvido como atividade prática para aprender os conceitos iniciais do React, JSX e componentização.

A aplicação utiliza quatro componentes funcionais: Header, Footer, Card e Lista.

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- CSS
- Vite

## Componentes desenvolvidos

- **Header:** apresenta o título da aplicação.
- **Footer:** apresenta o rodapé.
- **Card:** recebe título e descrição através de props.
- **Lista:** recebe um array de strings via props e utiliza o método map() para renderizar os elementos.

## Reflexão: DOM, React e Virtual DOM

A abordagem imperativa, utilizada no JavaScript puro, consiste em informar passo a passo ao navegador o que deve ser feito, manipulando diretamente os elementos do DOM. Por exemplo, para alterar um texto, precisamos localizar o elemento e modificar seu conteúdo através de comandos JavaScript.

Já a abordagem declarativa, utilizada pelo React, permite descrever como a interface deve aparecer em determinado estado. O React fica responsável por atualizar a interface quando os dados mudam, tornando o desenvolvimento mais organizado e facilitando a reutilização de componentes.

O Virtual DOM é uma representação virtual do DOM real. Quando ocorre uma alteração, o React compara a nova versão com a anterior e identifica quais partes precisam ser atualizadas. Assim, evita alterações desnecessárias no DOM real, contribuindo para melhorar a eficiência das atualizações da interface.

## Autor

Desenvolvido por Matheus.

Estudante de Engenharia de Computação.
