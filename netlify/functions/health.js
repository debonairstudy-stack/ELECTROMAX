const { createNetlifyHandler } = require('../../api/_netlify_adapter');
const healthHandler = require('../../api/health');

exports.handler = createNetlifyHandler(healthHandler);
