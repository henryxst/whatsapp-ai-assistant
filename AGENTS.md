# 🤖 AGENTS.md - Guia de Colaboração IA + OpenCode

Este documento orienta o fluxo de colaboração estruturado entre ChatGPT (arquiteto/consultor) e OpenCode (desenvolvedor executivo) para o projeto NEXA AI, garantindo qualidade, rastreabilidade e redução de erros.

## 📁 Documentos de Colaboração Obrigatórios

Os seguintes documentos formam o sistema de documentação colaborativa e devem ser mantidos sincronizados via Git:

### 1. AI_PROTOCOL.md
**Objetivo:** Regras obrigatórias de colaboração entre as IAs  
**Conteúdo:** Responsabilidades, fluxo de trabalho, sistema de aprovação, regras absolutas  
**Atualização:** Protocolo raramente muda, atualizado apenas em mudanças estruturais

### 2. AI_INBOX.md
**Objetivo:** Registro de propostas e instruções do ChatGPT  
**Conteúdo:** Propostas técnicas, revisões, análises recebidas do ChatGPT  
**Atualização:** Toda vez que o ChatGPT enviar uma proposta ou instrução

### 3. AI_REPORT.md
**Objetivo:** Relatórios do OpenCode para o ChatGPT  
**Conteúdo:** Análises de propostas, resultados de implementação, divergências encontradas  
**Atualização:** Toda vez que o OpenCode analisar uma proposta ou concluir implementação

### 4. DECISIONS.md
**Objetivo:** Registro de decisões técnicas aprovadas  
**Conteúdo:** Decisões técnicas, justificativas, impactos e referências  
**Atualização:** Toda vez que uma decisão técnica for aprovada

### 5. GPT_CONTEXT.md
**Objetivo:** Contexto central atualizado do projeto  
**Conteúdo:** Arquitetura, tecnologias, funcionalidades, problemas conhecidos  
**Atualização:** Sempre houver alterações significativas na arquitetura

### 6. TASKS.md
**Objetivo:** Registro de tarefas, responsáveis e estados  
**Conteúdo:** Tarefas concluídas, em progresso, próximas etapas  
**Atualização:** Diária ou ao concluir tarefas significativas

### 7. CHANGELOG.md
**Objetivo:** Histórico formal de alterações  
**Conteúdo:** Mudanças por versão, correções, novas funcionalidades  
**Atualização:** Após cada deploy ou milestone importante

## 🔄 Procedimento de Atualização

### Passo 1: Verificar estado atual
```bash
git status
git diff --name-only
```

### Passo 2: Atualizar documentos necessários (seguindo AI_PROTOCOL.md)
- Edite os documentos conforme o fluxo de colaboração
- Mantenha informações precisas (não invente dados)
- Não inclua credenciais ou arquivos .env

### Passo 3: Adicionar ao staging
```bash
git add AI_PROTOCOL.md
git add AI_INBOX.md
git add AI_REPORT.md
git add DECISIONS.md
git add GPT_CONTEXT.md
git add TASKS.md
git add CHANGELOG.md
git add AGENTS.md
```

### Passo 4: Commitar alterações
```bash
git commit -m "docs: atualiza sistema de documentação colaborativa"
```

### Passo 5: Enviar para repositório remoto
```bash
git push origin main
```

## 🤖 Protocolo de Colaboração

### ChatGPT (Arquiteto/Consultor)
- Analisa requisitos e propõe soluções
- Revisa implementações e identifica riscos
- Fornece orientações técnicas
- Valida propostas contra arquitetura existente

### OpenCode (Desenvolvedor Executivo)
- Analisa código real antes de implementar
- Conferir propostas com arquitetura existente
- Implementa, testa e documenta
- Informa divergências e problemas encontrados

### Sistema de Aprovação
- **BAIXO RISCO:** Alterações pequenas e reversíveis
- **MÉDIO RISCO:** Exige análise de impacto e testes
- **ALTO RISCO:** Exige autorização explícita do usuário

## ⚠ Regras Importantes

1. **Nunca** incluir credenciais, tokens ou arquivos .env nos documentos
2. **Nunca** fazer commits ou pushes sem autorização explícita
3. **Sempre** verificar o estado atual do Git antes de modificar
4. **Preservar** integralmente o código e estrutura existente
5. **Não inventar** informações - basear-se apenas no projeto atual
6. **Nunca** considerar uma sugestão do ChatGPT como decisão aprovada automaticamente
7. **Nunca** permitir que o OpenCode invente uma aprovação do ChatGPT

## 📊 Formato Padrão de Tarefa

```markdown
## T-[ID ÚNICO]

**Objetivo:** [Descrição clara]
**Contexto:** [Informações relevantes]
**Arquivos Envolvidos:** [Lista de arquivos]
**Critérios de Aceitação:** [Lista de critérios]
**Riscos Identificados:** [Lista de riscos]
**Estado Atual:** [Proposta/Análise/Implementação/Testes/Concluído]
**Responsável:** [ChatGPT/OpenCode/Usuário]
**Próxima Ação:** [Próximo passo]
**Resultados dos Testes:** [Aprovados/Reprovados/Pendentes]
```

## 📊 Verificação de Sincronização

Para verificar se os documentos estão atualizados:

```bash
# Verificar estado local
git status

# Verificar diferenças
git diff

# Verificar repositório remoto
git log --oneline origin/main -5
```

## 🔄 Fluxo Completo de Colaboração

1. **Proposta:** ChatGPT gera proposta → salva em AI_INBOX.md
2. **Análise:** OpenCode analisa → registra em AI_REPORT.md
3. **Decisão:** Decisões são registradas em DECISIONS.md
4. **Implementação:** Segue protocolo do AI_PROTOCOL.md
5. **Documentação:** Contexto atualizado em GPT_CONTEXT.md
6. **Progresso:** Tarefas atualizadas em TASKS.md
7. **Histórico:** Alterações registradas em CHANGELOG.md
8. **Sincronização:** Alterações enviadas para GitHub
9. **Revisão:** ChatGPT pode revisar via repositório remoto

## 🎯 Exemplo de Fluxo Completo

1. ChatGPT identifica melhoria técnica
2. ChatGPT registra proposta em AI_INBOX.md
3. OpenCode consulta proposta → analisa código real
4. OpenCode registra análise em AI_REPORT.md
5. Decisão é tomada → registra em DECISIONS.md
6. OpenCode implementa alteração (se aprovado)
7. OpenCode atualiza GPT_CONTEXT.md e TASKS.md
8. OpenCode registra relatório final em AI_REPORT.md
9. OpenCode solicita autorização para commit/push
10. Usuário autoriza
11. OpenCode executa commit/push
12. Documentos ficam disponíveis para revisão do ChatGPT via GitHub

---

🔄 *Última atualização: 03/12/2026 - Sistema de colaboração estabelecido*