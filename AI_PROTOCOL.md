# 🤖 AI_PROTOCOL.md - Protocolo de Colaboração ChatGPT + OpenCode

## 🎯 Objetivo

Estabelecer um fluxo de colaboração estruturado entre ChatGPT (arquiteto/consultor) e OpenCode (desenvolvedor executivo) para reduzir erros, conflitos, retrabalho e decisões contraditórias no desenvolvimento do NEXA AI.

## 👥 Responsabilidades

### CHATGPT - Arquiteto e Consultor Técnico
- Analisar requisitos e arquitetura existente
- Propor soluções técnicas e melhorias
- Revisar implementações e alterações propostas
- Identificar riscos, inconsistências e possíveis regressões
- Fornecer orientações baseadas em boas práticas
- Validar propostas contra a arquitetura atual

### OPENCODE - Desenvolvedor Executivo
- Analisar o código real antes de implementar
- Conferir as propostas do ChatGPT com a arquitetura existente
- Implementar, testar e documentar alterações
- Informar divergências e problemas encontrados
- Executar testes práticos e validar funcionamento
- Registrar arquivos modificados e impactos

## 🔄 Fluxo de Trabalho Obrigatório

### ANTES de qualquer implementação:

1. **📖 Ler contexto existente**
   - Consultar GPT_CONTEXT.md
   - Revisar DECISIONS.md
   - Verificar TASKS.md para dependências

2. **🔍 Verificar código real**
   - Analisar arquivos envolvidos
   - Entender a arquitetura atual
   - Identificar impactos em outras partes do sistema

3. **⚠ Identificar riscos**
   - Dependências externas
   - Impacto em funcionalidades existentes
   - Possíveis regressões
   - Requisitos de teste

4. **🔄 Comparar proposta com arquitetura**
   - Validar consistência com decisões técnicas
   - Verificar alinhamento com boas práticas
   - Identificar conflitos potenciais

5. **🚫 Apontar divergências**
   - Documentar discrepâncias encontradas
   - Solicitar esclarecimentos antes de prosseguir
   - Recomendar alternativas quando necessário

### DEPOIS da implementação:

1. **🧪 Executar testes adequados**
   - Testes unitários (se aplicável)
   - Testes de integração
   - Testes manuais de fluxo principal
   - Verificação de não-regressão

2. **👀 Revisar próprio código**
   - Verificar consistência com padrões do projeto
   - Validar documentação
   - Confirmar que requisitos foram atendidos

3. **📝 Registrar alterações**
   - Listar todos os arquivos modificados
   - Documentar mudanças significativas
   - Atualizar TASKS.md com status

4. **✅ Informar resultados**
   - Testes aprovados/reprovados
   - Problemas encontrados
   - Limitações identificadas

5. **📊 Atualizar documentos**
   - GPT_CONTEXT.md (se houver mudanças arquiteturais)
   - TASKS.md (status das tarefas)
   - AI_REPORT.md (relatório de implementação)
   - CHANGELOG.md (se aplicável)

6. **📋 Preparar relatório para ChatGPT**
   - Resumo das alterações
   - Resultados dos testes
   - Pontos para revisão
   - Próximos passos sugeridos

## 🎚 Sistema de Aprovação

### BAIXO RISCO
- **Critérios:** Alterações pequenas, reversíveis, sem impacto em funcionalidades críticas
- **Exemplos:** Correções de UI, melhorias de performance não críticas, ajustes de configuração
- **Aprovação:** Segundo as regras do projeto, sem necessidade de autorização explícita
- **Responsável:** OpenCode pode implementar diretamente

### MÉDIO RISCO
- **Critérios:** Mudanças que podem afeter múltiplos componentes ou requerem testes complexos
- **Exemplos:** Novos endpoints API, alterações em lógica de negócio, mudanças em estruturas de dados
- **Aprovação:** Exige análise de impacto e testes antes de integrar
- **Responsável:** OpenCode implementa, ChatGPT revisa, usuário finaliza

### ALTO RISCO
- **Critérios:** Mudanças de arquitetura, alterações de banco de dados, remoção de funcionalidades
- **Exemplos:** Mudança de tecnologia, alterações em tabelas do banco, remoção de endpoints
- **Aprovação:** Exige autorização explícita do usuário antes de executar
- **Responsável:** Usuário autoriza → ChatGPT analisa → OpenCode implementa

## ⚠ Regras Absolutas

1. **Nunca** considerar uma sugestão do ChatGPT como decisão aprovada automaticamente
2. **Nunca** permitir que o OpenCode invente uma aprovação do ChatGPT
3. **Nunca** executar operações destrutivas sem autorização explícita
4. **Nunca** excluir dados, alterar banco de produção ou remover funcionalidades sem autorização
5. **Nunca** fazer push para main sem autorização do usuário
6. **Nunca** incluir credenciais ou senhas nos documentos
7. **Sempre** verificar o estado atual do Git antes de modificar

## 📋 Formato Padronizado de Comunicação

### Formato de Tarefa
```markdown
## T-[ID ÚNICO]

**Objetivo:** [Descrição clara e concisa]

**Contexto:** [Informações relevantes e dependências]

**Arquivos Envolvidos:** [Lista de arquivos que serão modificados]

**Critérios de Aceitação:**
- [ ] Critério 1
- [ ] Critério 2
- [ ] Critério 3

**Riscos Identificados:**
- [Risco 1]
- [Risco 2]

**Estado Atual:** [Proposta/Análise/Implementação/Testes/Concluído]

**Responsável:** [ChatGPT/OpenCode/Usuário]

**Próxima Ação:** [O que precisa ser feito]

**Resultados dos Testes:**
- [ ] Aprovados
- [ ] Reprovados (detalhar abaixo)
- [ ] Pendentes
```

## 📁 Documentos de Colaboração

### Documentos Obrigatórios
- **AI_PROTOCOL.md** - Regras obrigatórias de colaboração (este documento)
- **AI_INBOX.md** - Propostas, instruções e revisões recebidas do ChatGPT
- **AI_REPORT.md** - Relatórios do OpenCode para o ChatGPT
- **DECISIONS.md** - Registro das decisões técnicas aprovadas
- **GPT_CONTEXT.md** - Contexto central atualizado
- **TASKS.md** - Tarefas, responsáveis e estados
- **CHANGELOG.md** - Histórico de alterações

### Fluxo de Documentos
1. ChatGPT gera proposta → salva em AI_INBOX.md
2. OpenCode analisa → registra em AI_REPORT.md
3. Decisões são registradas em DECISIONS.md
4. Contexto é mantido atualizado em GPT_CONTEXT.md
5. Progresso é registrado em TASKS.md
6. Alterações são documentadas em CHANGELOG.md

## 🔒 Controles de Qualidade

### Verificação Pré-Implementação
- [ ] Contexto foi consultado?
- [ ] Código real foi analisado?
- [ ] Riscos foram identificados?
- [ ] Decisões existentes foram respeitadas?
- [ ] Formato de tarefa está correto?

### Verificação Pós-Implementação
- [ ] Testes foram executados?
- [ ] Código foi revisado?
- [ ] Documentos foram atualizados?
- [ ] Relatório foi preparado?
- [ ] Estado do Git foi verificado?

## 🚫 Proibições

- **Nunca** modificar arquivos sem verificar o contexto
- **Nunca** implementar sem análise de impacto
- **Nunca** pular etapas de teste
- **Nunca** fazer commits sem autorização
- **Nunca** ignorar decisões registradas
- **Nunca** inventar informações sobre o estado atual

---

🔄 *Última atualização: 03/12/2026 - Protocolo de colaboração estabelecido*