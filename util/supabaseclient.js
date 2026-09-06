const {createClient} = require('@supabase/supabase-js');

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASEKEY, {
    db: {schema: 'skillforge'}
});

module.exports = {
    supabase
};
