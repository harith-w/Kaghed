import { createClient } from '@supabase/supabase-js';

// استبدل الكلام العربي بالروابط والمفاتيح الخاصة بك
const supabaseUrl = 'https://ywwfrfrvblpccuoujhse.supabase.co';
const supabaseKey = 'sb_publishable_l_uBj4KzSYDnMG8tbxq2Yg_tSas9HpI';

export const supabase = createClient(supabaseUrl, supabaseKey);