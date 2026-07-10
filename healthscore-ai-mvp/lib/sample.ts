import {Account} from './types';
import {band,calculateScore,inferAlert,inferCluster} from './scoring';
const raw:Omit<Account,'score'|'projectedScore'|'band'|'cluster'|'alert'>[]=[
{id:'ACC-001',name:'Confiança Seguros',csm:'Ana',tier:'T4',phase:'Ongoing',status:'Ativo',mrr:4200,weeksWithContent:1,publicationBaselinePct:35,mauPct:12,engagementBaselinePct:28,modulesUsed:1,ticketSeverity:'Crítico',criticalTicketDays:11,paymentDelayDays:0,onboardingProgress:100},
{id:'ACC-002',name:'Grupo Horizonte',csm:'Bruno',tier:'T5',phase:'Ongoing',status:'Ativo',mrr:1800,weeksWithContent:4,publicationBaselinePct:110,mauPct:42,engagementBaselinePct:94,modulesUsed:5,ticketSeverity:'Nenhum',criticalTicketDays:0,paymentDelayDays:0,onboardingProgress:100},
{id:'ACC-003',name:'Nova Energia',csm:'Carla',tier:'T3',phase:'Onboarding',status:'Ativo',mrr:7600,weeksWithContent:1,publicationBaselinePct:40,mauPct:8,engagementBaselinePct:20,modulesUsed:1,ticketSeverity:'Médio',criticalTicketDays:2,paymentDelayDays:0,onboardingProgress:44},
{id:'ACC-004',name:'Atlas Educação',csm:'Ana',tier:'T4',phase:'Ongoing',status:'Ativo',mrr:3100,weeksWithContent:4,publicationBaselinePct:120,mauPct:9,engagementBaselinePct:22,modulesUsed:3,ticketSeverity:'Nenhum',criticalTicketDays:0,paymentDelayDays:0,onboardingProgress:100},
{id:'ACC-005',name:'Vértice Tech',csm:'Diego',tier:'T2',phase:'Ongoing',status:'Cancelado (Churn)',mrr:9800,weeksWithContent:0,publicationBaselinePct:0,mauPct:0,engagementBaselinePct:0,modulesUsed:0,ticketSeverity:'Nenhum',criticalTicketDays:0,paymentDelayDays:0,onboardingProgress:100}
];
export const sampleAccounts:Account[]=raw.map(a=>{const score=calculateScore(a);const projected=Math.max(0,Math.min(100,score+(a.ticketSeverity==='Crítico'?-12:a.mauPct<15?-7:4)));return {...a,score,projectedScore:projected,band:band(score),cluster:inferCluster(a),alert:inferAlert(a)}});
