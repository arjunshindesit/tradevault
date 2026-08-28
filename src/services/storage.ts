import {supabase} from '../lib/supabase';
export async function uploadTradeImage(userId:string,tradeId:string,file:File){const safe=file.name.replace(/[^a-zA-Z0-9._-]/g,'_');const path=`${userId}/${tradeId}/${crypto.randomUUID()}-${safe}`;const {error}=await supabase.storage.from('trade-images').upload(path,file,{contentType:file.type,upsert:false});if(error)throw error;return path;}
export async function signedImageUrl(path:string,expires=3600){return supabase.storage.from('trade-images').createSignedUrl(path,expires);}
export async function removeTradeImage(path:string){return supabase.storage.from('trade-images').remove([path]);}
