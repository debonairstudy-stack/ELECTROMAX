const { createNetlifyHandler } = require('../../api/_netlify_adapter');
const stateHandler = require('../../api/state');

exports.handler = createNetlifyHandler(stateHandler);
