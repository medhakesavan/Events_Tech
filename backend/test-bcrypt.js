const bcrypt = require('bcryptjs');
async function test() {
    try {
        const hash = await bcrypt.hash('testpassword', 10);
        console.log('Hash success:', hash);
        const match = await bcrypt.compare('testpassword', hash);
        console.log('Match success:', match);
    } catch (e) {
        console.error('Bcrypt error:', e);
    }
}
test();
