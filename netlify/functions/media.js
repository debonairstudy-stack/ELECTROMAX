const { createNetlifyHandler } = require('../../api/_netlify_adapter');
const mediaHandler = require('../../api/media');

exports.handler = createNetlifyHandler(mediaHandler);
