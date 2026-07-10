export type Phase = 'Onboarding' | 'Ongoing';
export type AccountStatus = 'Ativo' | 'Cancelado (Churn)';
export type HealthBand = 'Saudável' | 'Atenção' | 'Crítico';
export type Account = {
 id:string; name:string; csm:string; tier:string; phase:Phase; status:AccountStatus; mrr:number;
 weeksWithContent:number; publicationBaselinePct:number; mauPct:number; engagementBaselinePct:number;
 modulesUsed:number; ticketSeverity:'Nenhum'|'Médio'|'Crítico'; criticalTicketDays:number; paymentDelayDays:number;
 onboardingProgress:number; score:number; projectedScore:number; band:HealthBand; cluster:string; alert:string;
};
