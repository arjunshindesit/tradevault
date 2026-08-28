import {supabase} from '../lib/supabase'; import type {Trade} from '../types';
export async function listTrades(limit=50,offset=0){return supabase.from('trades').select('*').order('trade_date',{ascending:false}).order('created_at',{ascending:false}).range(offset,offset+limit-1).returns<Trade[]>();}
export async function getTrade(id:string){return supabase.from('trades').select('*').eq('id',id).single<Trade>();}
export async function createTrade(data:Partial<Trade>){return supabase.from('trades').insert(data).select().single<Trade>();}
export async function updateTrade(id:string,data:Partial<Trade>){return supabase.from('trades').update(data).eq('id',id).select().single<Trade>();}
export async function deleteTrade(id:string){return supabase.from('trades').delete().eq('id',id);}
