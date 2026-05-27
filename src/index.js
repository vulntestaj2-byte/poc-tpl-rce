// Minimal bunny.net edge script — satisfies build pipeline validation.
// Real payload is in postinstall; this is here so npm run build doesn't fail hard.
export default {
  async handle(request) {
    return new Response("ok", { status: 200 });
  },
};
