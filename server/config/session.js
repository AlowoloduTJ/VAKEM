const config = require('./server');

module.exports = {
  secret: config.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: config.env === 'production',
    httpOnly: true,
    maxAge: config.sessionMaxAge,
    sameSite: 'strict'
  }
};
