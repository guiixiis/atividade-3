import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import Card from '../components/Card';
import CodeBlock from '../components/CodeBlock';
import ResultBox from '../components/ResultBox';
import { theme, spacing } from '../theme/theme';
import { resultadoSoma } from '../exemplos/usaMatematica';

export default function Bloco2Screen({ onBack }) {
  // Exercício 1
  const cores = ['azul', 'verde'];
  const novasCores = [...cores, 'amarelo'];

  // Exercício 2
  function mediaTurma(...notas) {
    const total = notas.reduce((soma, nota) => soma + nota, 0);
    return total / notas.length;
  }
  const media = mediaTurma(8, 7.5, 9, 6);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header
        badge="BLOCO 2 DE 4"
        title="Spread, Rest e Módulos"
        subtitle="Aula 03 · JavaScript ES6+"
        onBack={onBack}
      />

      <Card
        number={1}
        title="Spread em array de cores"
        statement={'Dado cores = ["azul", "verde"], use spread para criar um novo array adicionando "amarelo", sem alterar o original.'}
      >
        <CodeBlock
          code={`const cores = ['azul', 'verde'];\nconst novasCores = [...cores, 'amarelo'];`}
        />
        <ResultBox label="original" value={JSON.stringify(cores)} />
        <ResultBox label="novo array" value={JSON.stringify(novasCores)} />
      </Card>

      <Card
        number={2}
        title="mediaTurma(...notas) com rest"
        statement="Escreva uma função mediaTurma(...notas) que recebe quantas notas quiser e devolve a média usando rest."
      >
        <CodeBlock
          code={`function mediaTurma(...notas) {\n  const total = notas.reduce((soma, n) => soma + n, 0);\n  return total / notas.length;\n}\n\nmediaTurma(8, 7.5, 9, 6);`}
        />
        <ResultBox value={`média = ${media.toFixed(2)}`} />
      </Card>

      <Card
        number={3}
        title="Módulos: export/import"
        statement="Crie dois arquivos: matematica.js com export nomeado de uma função somar, e um segundo arquivo que importa e usa essa função."
      >
        <CodeBlock
          code={`// matematica.js\nexport function somar(a, b) {\n  return a + b;\n}\n\n// usaMatematica.js\nimport { somar } from './matematica';\nexport const resultadoSoma = somar(7, 5);`}
        />
        <ResultBox
          label="resultado importado de usaMatematica.js"
          value={`resultadoSoma = ${resultadoSoma}`}
        />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  content: { padding: spacing.lg, paddingBottom: 60 },
});
