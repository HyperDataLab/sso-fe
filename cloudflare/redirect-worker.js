// auth.hyperdatalab.org: the standalone SSO (sso-be) is retired; sign-in now lives on the
// homepage (Firebase Auth). Every request is redirected there.
const TARGET = 'https://hyperdatalab.org';

export default {
  fetch(request) {
    const { pathname } = new URL(request.url);
    const path = pathname.replace(/\/+$/, '');
    const location = path === '/register' ? `${TARGET}/register` : `${TARGET}/login`;
    return Response.redirect(location, 301);
  },
};
