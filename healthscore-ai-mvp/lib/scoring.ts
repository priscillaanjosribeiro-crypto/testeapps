import {Account, HealthBand} from './types';
export const defaultWeights={adoption:30,engagement:20,depth:15,support:25,financial:10};
const cadence=(v:number)=>v>=4?100:v===3?75:v===2?50:v===1?25:0;
const baseline=(v:number)=>v>=100?100:v>=70?70:v>=40?40:10;
const mau=(v:number)=>v>=35?100:v>=25?70:v>=15?40:10;
const modules=(v:number)=>v>=5?100:v>=3?70:v===2?40:10;
const support=(severity:Account['ticketSeverity'],days:number)=>severity==='Nenhum'?100:severity==='Médio'?70:days>7?10:30;
const financial=(days:number)=>days===0?100:days<=7?80:days<=15?40:10;
export function band(score:number):HealthBand{return score>=60?'Saudável':score>=50?'Atenção':'Crítico'}
export function calculateScore(a:Omit<Account,'score'|'projectedScore'|'band'|'cluster'|'alert'>){
 if(a.status==='Cancelado (Churn)') return 0;
 if(a.phase==='Onboarding'){
   const score=Math.round(a.onboardingProgress*.55 + mau(a.mauPct)*.20 + support(a.ticketSeverity,a.criticalTicketDays)*.15 + financial(a.paymentDelayDays)*.10);
   return score;
 }
 const adoption=(cadence(a.weeksWithContent)+baseline(a.publicationBaselinePct))/2;
 const engagement=(mau(a.mauPct)+baseline(a.engagementBaselinePct))/2;
 return Math.round(adoption*.30+engagement*.20+modules(a.modulesUsed)*.15+support(a.ticketSeverity,a.criticalTicketDays)*.25+financial(a.paymentDelayDays)*.10);
}
export function inferCluster(a:Omit<Account,'score'|'projectedScore'|'band'|'cluster'|'alert'>){
 if(a.status==='Cancelado (Churn)') return 'Churn registrado';
 if(a.phase==='Onboarding' && a.onboardingProgress<50) return 'Onboarding atrasado';
 if(a.ticketSeverity==='Crítico') return 'Fricção técnica';
 if(a.paymentDelayDays>8) return 'Risco financeiro';
 if(a.weeksWithContent>=3 && a.mauPct<15) return 'Máquina de conteúdo';
 if(a.weeksWithContent<=1 && a.mauPct>=15) return 'Falta de calendário';
 if(a.modulesUsed<=1) return 'Baixa profundidade';
 return 'Operação consistente';
}
export function inferAlert(a:Omit<Account,'score'|'projectedScore'|'band'|'cluster'|'alert'>){
 if(a.status==='Cancelado (Churn)') return 'Conta cancelada — histórico preservado';
 if(a.criticalTicketDays>7) return 'Crítico de suporte aberto há mais de 7 dias';
 if(a.paymentDelayDays>8) return 'Atraso financeiro superior a 8 dias';
 if(a.phase==='Onboarding' && a.onboardingProgress<50) return 'Onboarding com progresso abaixo de 50%';
 if(a.weeksWithContent===0) return 'Sem publicação no ciclo';
 if(a.mauPct<10) return 'Uso restrito / admin-only';
 return 'Sem alerta crítico';
}
