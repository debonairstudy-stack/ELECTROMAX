function createNetlifyHandler(apiHandler) {
  return async function handler(event) {
    const headers = {};
    if (event.headers && typeof event.headers === 'object') {
      for (const [k, v] of Object.entries(event.headers)) {
        headers[k.toLowerCase()] = v;
      }
    }

    let rawBody = event.body || '';
    if (event.isBase64Encoded && rawBody) {
      rawBody = Buffer.from(rawBody, 'base64').toString('utf8');
    }

    let parsedBody = null;
    if (rawBody) {
      try {
        parsedBody = JSON.parse(rawBody);
      } catch {
        parsedBody = null;
      }
    }

    const qs = event.queryStringParameters && typeof event.queryStringParameters === 'object'
      ? new URLSearchParams(event.queryStringParameters).toString()
      : '';
    const fullUrl = (event.path || '/') + (qs ? `?${qs}` : '');

    const req = {
      method: event.httpMethod || 'GET',
      headers,
      url: fullUrl,
      body: parsedBody,
      socket: { encrypted: headers['x-forwarded-proto'] === 'https' },
      on(ev, cb) {
        if (ev === 'data' && rawBody && !parsedBody) cb(Buffer.from(rawBody, 'utf8'));
        if (ev === 'end') cb();
      },
      destroy() {}
    };

    const resHeaders = {};
    const multiValueHeaders = {};
    let statusCode = 200;
    let bodyOut = '';

    await new Promise((resolve) => {
      const res = {
        get statusCode() {
          return statusCode;
        },
        set statusCode(code) {
          statusCode = Number(code) || 200;
        },
        setHeader(name, value) {
          const key = String(name);
          if (key.toLowerCase() === 'set-cookie') {
            multiValueHeaders['Set-Cookie'] = Array.isArray(value) ? value : [String(value)];
          } else {
            resHeaders[key] = Array.isArray(value) ? value.join(', ') : String(value);
          }
        },
        end(chunk) {
          if (chunk !== undefined && chunk !== null) {
            bodyOut += Buffer.isBuffer(chunk) ? chunk.toString('utf8') : String(chunk);
          }
          resolve();
        }
      };

      Promise.resolve(apiHandler(req, res)).catch((err) => {
        statusCode = 500;
        resHeaders['Content-Type'] = 'application/json; charset=utf-8';
        bodyOut = JSON.stringify({ ok: false, error: err?.message || 'Error interno' });
        resolve();
      });
    });

    return {
      statusCode,
      headers: resHeaders,
      multiValueHeaders,
      body: bodyOut
    };
  };
}

module.exports = { createNetlifyHandler };
