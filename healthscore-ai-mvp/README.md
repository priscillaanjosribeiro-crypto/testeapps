# PulseScore AI — MVP

MVP de plataforma de Health Score configurável, baseado nos modelos T4/T5 e T1/T2/T3 fornecidos.

## O que já funciona
- Dashboard executivo com filtros por fase e status.
- Fases independentes: `Onboarding` e `Ongoing`.
- Status independentes: `Ativo` e `Cancelado (Churn)`.
- Modelos de cálculo diferentes para onboarding e ongoing.
- Importação de XLSX/CSV no navegador.
- Upsert por `ID_Conta`: atualiza registros existentes e adiciona novos.
- Preserva contas que não aparecem no arquivo importado.
- Ranking de prioridade por impacto financeiro.
- Cluster e alerta automáticos.

## Rodar localmente
```bash
npm install
npm run dev
```
Abra `http://localhost:3000`.

## Publicar
1. Crie um repositório no GitHub e envie estes arquivos.
2. Na Vercel, escolha **Add New > Project** e importe o repositório.
3. O framework será reconhecido como Next.js.
4. Para a etapa com banco, crie um projeto Supabase, execute `supabase/schema.sql` e configure as variáveis de `.env.example`.

## Formato recomendado da planilha
`ID_Conta, Cliente, CSM, Tier, Fase, Status, MRR, MAU %, Semanas com conteúdo, % baseline publicações, % baseline engajamento, Módulos usados, Severidade ticket, Dias ticket crítico, Dias de atraso, Progresso onboarding`

## Próximas etapas técnicas
- Persistir importações e regras no Supabase.
- Autenticação e separação por empresa (multi-tenant).
- Mapeador visual de colunas.
- Histórico real por ciclo antes do upsert.
- Conector Google Sheets por URL/API.
- Alertas por e-mail e digest semanal.
- IA para explicar risco e gerar plano de ação; o score continua determinístico e auditável.
