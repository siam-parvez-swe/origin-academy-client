const api = process.env.API_URL || "http://localhost:5000";
export default { rewrites: async () => [{ source: "/api/:path*", destination: `${api}/api/:path*` }] };
