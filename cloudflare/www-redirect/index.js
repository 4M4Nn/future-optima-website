// 301s every request on www.futureoptimaitsolutions.com to the apex domain,
// preserving path and query string.
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.hostname = "futureoptimaitsolutions.com";
    return Response.redirect(url.toString(), 301);
  },
};
