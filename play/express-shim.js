// A tiny Express-style engine for the Kalvium practice sandbox.
// It mimics the parts of Express 5 used in this Learning Unit: routes, app.use,
// express.json(), req.body, res.status(), res.json(), res.send(), and the default 404.
(function (root) {
  function elog(text) {
    if (typeof root.__expressLog === "function") root.__expressLog(text);
    else if (typeof console !== "undefined") console.error(text);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function errorPage(text) {
    return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>Error</title>\n</head>\n<body>\n<pre>' +
      escapeHtml(text) + "</pre>\n</body>\n</html>\n";
  }

  function compilePath(path) {
    var names = [];
    var src = path.split("/").map(function (seg) {
      if (seg.charAt(0) === ":") { names.push(seg.slice(1)); return "([^/]+)"; }
      return seg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }).join("/");
    return { re: new RegExp("^" + src + "/?$", "i"), names: names };
  }

  function express() {
    var stack = [];
    var app = function () {};

    function addRoute(method, path, handlers) {
      var c = compilePath(path);
      handlers.forEach(function (h) { stack.push({ kind: "route", method: method, c: c, fn: h }); });
    }
    ["get", "post", "put", "patch", "delete"].forEach(function (m) {
      app[m] = function (path) {
        addRoute(m.toUpperCase(), path, Array.prototype.slice.call(arguments, 1));
        return app;
      };
    });
    app.use = function (a, b) {
      if (typeof a === "function") stack.push({ kind: "use", prefix: "", fn: a });
      else stack.push({ kind: "use", prefix: a.replace(/\/$/, ""), fn: b });
      return app;
    };
    app.listen = function (port, cb) {
      if (typeof cb === "function") cb();
      return { close: function () {} };
    };
    app.set = function () { return app; };
    app.disable = function () { return app; };

    // handle(): the sandbox calls this once per request. Returns a Promise of the response.
    app.handle = function (input) {
      return new Promise(function (resolve) {
        var url = input.path;
        var q = url.indexOf("?");
        var pathname = q === -1 ? url : url.slice(0, q);
        var headers = {};
        Object.keys(input.headers || {}).forEach(function (k) { headers[k.toLowerCase()] = input.headers[k]; });

        var req = {
          method: input.method, url: url, originalUrl: url, path: pathname,
          headers: headers, params: {}, query: {}, body: undefined,
          rawBody: input.body === undefined ? "" : input.body,
          get: function (n) { return headers[String(n).toLowerCase()]; },
        };
        if (q !== -1) {
          req.query = Object.fromEntries(new URLSearchParams(url.slice(q + 1)).entries());
        }

        var out = { status: 200, headers: {}, body: "" };
        var sent = false;
        var res = {
          statusCode: 200,
          status: function (n) { res.statusCode = n; return res; },
          set: function (k, v) { out.headers[String(k).toLowerCase()] = String(v); return res; },
          setHeader: function (k, v) { return res.set(k, v); },
          type: function (t) { return res.set("content-type", t === "json" ? "application/json" : t === "html" ? "text/html; charset=utf-8" : t); },
          end: function (s) { finish(s === undefined ? "" : String(s)); return res; },
          send: function (b) {
            if (b !== null && typeof b === "object") return res.json(b);
            if (typeof b === "number") throw new TypeError("res.send(status) is not supported. Use res.sendStatus(" + b + ") or res.status(" + b + ").send()");
            if (!out.headers["content-type"]) out.headers["content-type"] = "text/html; charset=utf-8";
            finish(b === undefined ? "" : String(b));
            return res;
          },
          json: function (b) {
            if (!out.headers["content-type"]) out.headers["content-type"] = "application/json; charset=utf-8";
            finish(JSON.stringify(b));
            return res;
          },
          sendStatus: function (n) {
            res.statusCode = n;
            out.headers["content-type"] = "text/plain; charset=utf-8";
            finish(({ 200: "OK", 201: "Created", 204: "No Content", 400: "Bad Request", 404: "Not Found", 500: "Internal Server Error" })[n] || String(n));
            return res;
          },
        };
        function finish(body) {
          if (sent) {
            var e = new Error("Cannot set headers after they are sent to the client");
            e.code = "ERR_HTTP_HEADERS_SENT";
            throw e;
          }
          sent = true;
          out.status = res.statusCode;
          out.body = body;
          resolve(out);
        }
        res.headersSent = false;

        var i = 0;
        function fail(err, status) {
          if (sent) {
            elog((err && err.code ? "Error [" + err.code + "]: " : "") + (err && err.message ? err.message : String(err)));
            return;
          }
          var s = status || err.status || err.statusCode || 500;
          if (s === 500) elog(err && err.stack ? String(err.stack).split("\n")[0] : String(err));
          res.statusCode = s;
          out.headers["content-type"] = "text/html; charset=utf-8";
          finish(errorPage(s === 500 ? (err && err.stack ? err.stack : String(err)) : (err && err.name ? err.name + ": " + err.message : String(err))));
        }
        function next(err) {
          if (sent) return;
          if (err) return fail(err);
          while (i < stack.length) {
            var layer = stack[i++];
            var run = false;
            if (layer.kind === "route") {
              if (layer.method !== req.method && !(req.method === "HEAD" && layer.method === "GET")) continue;
              var m = layer.c.re.exec(pathname);
              if (!m) continue;
              req.params = {};
              layer.c.names.forEach(function (n, k) { req.params[n] = decodeURIComponent(m[k + 1]); });
              run = true;
            } else {
              if (layer.prefix === "" || pathname === layer.prefix || pathname.indexOf(layer.prefix + "/") === 0) run = true;
            }
            if (!run) continue;
            try {
              var r = layer.fn(req, res, next);
              if (r && typeof r.then === "function") r.then(null, fail);
            } catch (e) { fail(e); }
            return;
          }
          res.statusCode = 404;
          out.headers["content-type"] = "text/html; charset=utf-8";
          finish(errorPage("Cannot " + req.method + " " + pathname));
        }
        next();
      });
    };
    return app;
  }

  express.json = function () {
    return function (req, res, next) {
      var type = (req.headers["content-type"] || "").toLowerCase();
      if (req.body !== undefined) return next();
      if (type.indexOf("application/json") !== 0 || req.rawBody === "") return next();
      try {
        req.body = JSON.parse(req.rawBody);
      } catch (e) {
        var err = new SyntaxError(e.message);
        err.status = 400;
        return next(err);
      }
      next();
    };
  };

  root.__express = express;
  if (typeof module !== "undefined" && module.exports) module.exports = express;
})(typeof self !== "undefined" ? self : globalThis);
