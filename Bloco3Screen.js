import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import Card from '../components/Card';
import CodeBlock from '../components/CodeBlock';
import ResultBox from '../components/ResultBox';
import { theme, spacing } from '../theme/theme';

export default function Bloco3Screen({ onBack }) {
  // Exercício 1
  const precos = [50, 120, 35, 200];
  const precosAcimaDe100 = precos.filter((preco) => preco > 100);

  // Exercício 2
  const precosComDesconto = precos.map((preco) => preco * 0.9);

  // Exercício 3
  const numeros = [12, 45, 7, 30, 5];
  const totalNumeros = numeros.reduce((soma, n) => soma + n, 0);

  // Exercício 4
  const alunos = [
    { id: 1, nome: 'Ana' },
    { id: 2, nome: 'Bruno' },
    { id: 3, nome: 'Carla' },
    { id: 4, nome: 'Diego' },
  ];
  const alunoEncontrado = alunos.find((aluno) => aluno.id === 3);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header
        badge="BLOCO 3 DE 4"
        title="Métodos de Array"
        subtitle="Aula 03 · JavaScript ES6+"
        onBack={onBack}
      />

      <Card
        number={1}
        title="filter: preços acima de 100"
        statement="Dado precos = [50, 120, 35, 200], use filter para pegar só os valores acima de 100."
      >
        <CodeBlock code={`const acimaDe100 = precos.filter((preco) => preco > 100);`} />
        <ResultBox value={JSON.stringify(precosAcimaDe100)} />
      </Card>

      <Card
        number={2}
        title="map: 10% de desconto"
        statement="Dado o array anterior, use map para aplicar 10% de desconto em todos os preços."
      >
        <CodeBlock code={`const comDesconto = precos.map((preco) => preco * 0.9);`} />
        <ResultBox value={JSON.stringify(precosComDesconto)} />
      </Card>

      <Card
        number={3}
        title="reduce: soma total"
        statement="Use reduce para somar o total de uma lista de 5 números à sua escolha."
      >
        <CodeBlock
          code={`const numeros = [12, 45, 7, 30, 5];\nconst total = numeros.reduce((soma, n) => soma + n, 0);`}
        />
        <ResultBox value={`total = ${totalNumeros}`} />
      </Card>

      <Card
        number={4}
        title="find: aluno pelo id"
        statement="Dado uma lista de alunos com id e nome, use find para localizar o aluno com id igual a 3."
      >
        <CodeBlock
          code={`const alunos = [\n  { id: 1, nome: 'Ana' },\n  { id: 2, nome: 'Bruno' },\n  { id: 3, nome: 'Carla' },\n  { id: 4, nome: 'Diego' },\n];\n\nconst encontrado = alunos.find((aluno) => aluno.id === 3);`}
        />
        <ResultBox value={JSON.stringify(alunoEncontrado)} />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  content: { padding: spacing.lg, paddingBottom: 60 },
});
