import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import Header from '../components/Header';
import Card from '../components/Card';
import CodeBlock from '../components/CodeBlock';
import ResultBox from '../components/ResultBox';
import { theme, spacing } from '../theme/theme';

export default function Bloco4Screen({ onBack }) {
  // Exercício 1
  const nomeEx1 = 'Léo';
  const saudacaoEx1 = `Olá ${nomeEx1}!`;

  // Exercício 2
  const objetoAluno = { nome: 'Marina', turma: 'React Native' };
  const apresentarAluno = ({ nome, turma }) => `${nome} está matriculado(a) em ${turma}`;
  const apresentacaoEx2 = apresentarAluno(objetoAluno);

  // Exercício 3
  const curso = {
    nome: 'React Native',
    professor: 'Bruno A. Dias',
    aula: 3,
    ativo: true,
  };
  const cursoJSON = JSON.stringify(curso);
  const cursoDeVolta = JSON.parse(cursoJSON);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Header
        badge="BLOCO 4 DE 4"
        title="Refatoração ES5 → ES6+ e JSON"
        subtitle="Aula 03 · JavaScript ES6+"
        onBack={onBack}
      />

      <Card
        number={1}
        title="ES5 → template literal"
        statement={
          'Refatore este código ES5:\nvar nome = "Léo"; console.log("Olá " + nome + "!");\nusando template literal.'
        }
      >
        <CodeBlock
          code={`// ANTES (ES5)\nvar nome = "Léo";\nconsole.log("Olá " + nome + "!");\n\n// DEPOIS (ES6+)\nconst nome = "Léo";\nconsole.log(\`Olá \${nome}!\`);`}
        />
        <ResultBox value={saudacaoEx1} />
      </Card>

      <Card
        number={2}
        title="ES5 (self = this) → arrow + destructuring"
        statement="Refatore: função antiga com var self = this e concatenação de string, usando arrow function e destructuring."
      >
        <CodeBlock
          code={`// ANTES (ES5)\nfunction Apresentacao(aluno) {\n  var self = this;\n  self.dizer = function () {\n    return aluno.nome + " está matriculado(a) em " + aluno.turma;\n  };\n}\n\n// DEPOIS (ES6+)\nconst apresentarAluno = ({ nome, turma }) =>\n  \`\${nome} está matriculado(a) em \${turma}\`;`}
        />
        <ResultBox value={apresentacaoEx2} />
      </Card>

      <Card
        number={3}
        title="JSON.stringify / JSON.parse"
        statement="Crie um objeto curso e converta para texto com JSON.stringify. Depois converta de volta com JSON.parse."
      >
        <CodeBlock
          code={`const curso = {\n  nome: 'React Native',\n  professor: 'Bruno A. Dias',\n  aula: 3,\n  ativo: true,\n};\n\nconst cursoJSON = JSON.stringify(curso);\nconst cursoDeVolta = JSON.parse(cursoJSON);`}
        />
        <ResultBox label="JSON.stringify(curso)" value={cursoJSON} />
        <ResultBox
          label="JSON.parse(cursoJSON).professor"
          value={cursoDeVolta.professor}
        />
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.bg },
  content: { padding: spacing.lg, paddingBottom: 60 },
});
