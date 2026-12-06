const { createNetlifyHandler } = require('../../api/_netlify_adapter');
const authHandler = require('../../api/auth');

exports.handler = createNetlifyHandler(authHandler);
