import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import Card from '../components/Card';
import CodeBlock from '../components/CodeBlock';
import ResultBox from '../components/ResultBox';
import { theme, spacing } from '../theme/theme';

export default function Bloco1Screen({ onBack }) {
  // Exercício 1
  const produto = { nome: 'Fone Bluetooth', preco: 149.9, estoque: 23 };
  const fraseProduto = `O produto ${produto.nome} custa R$ ${produto.preco.toFixed(
    2
  )} e possui ${produto.estoque} unidades em estoque.`;

  // Exercício 2
  const { preco, estoque } = produto;

  // Exercício 3
  const colegas = ['Ana', 'Bruno', 'Carla', 'Diego'];
  const [primeiroColega, ...restoColegas] = colegas;
  const ultimoColega = restoColegas[restoColegas.length - 1];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header
        badge="BLOCO 1 DE 4"
        title="Template Literals & Destructuring"
        subtitle="Aula 03 · JavaScript ES6+"
        onBack={onBack}
      />

      <Card
        number={1}
        title="Objeto produto + template literal"
        statement="Crie um objeto produto com nome, preço e estoque. Exiba uma frase usando template literal com os três dados."
      >
        <CodeBlock
          code={`const produto = {\n  nome: 'Fone Bluetooth',\n  preco: 149.9,\n  estoque: 23,\n};\n\nconst frase = \`O produto \${produto.nome} custa R$ \${produto.preco}\n  e possui \${produto.estoque} unidades em estoque.\`;`}
        />
        <ResultBox value={fraseProduto} />
      </Card>

      <Card
        number={2}
        title="Destructuring de preço e estoque"
        statement="Use destructuring para extrair preço e estoque do objeto produto em uma única linha."
      >
        <CodeBlock code={`const { preco, estoque } = produto;`} />
        <ResultBox value={`preco = ${preco}  |  estoque = ${estoque}`} />
      </Card>

      <Card
        number={3}
        title="Primeiro e último colega"
        statement="Crie um array com os nomes de 4 colegas. Use destructuring para pegar apenas o primeiro e o último."
      >
        <CodeBlock
          code={`const colegas = ['Ana', 'Bruno', 'Carla', 'Diego'];\n\n// pega o primeiro e "junta o resto" com rest\nconst [primeiro, ...resto] = colegas;\nconst ultimo = resto[resto.length - 1];`}
        />
        <ResultBox value={`primeiro = "${primeiroColega}"  |  ultimo = "${ultimoColega}"`} />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  content: { padding: spacing.lg, paddingBottom: 60 },
});
