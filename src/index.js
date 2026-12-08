export default {
  async fetch(request, env, ctx) {
    const body = await request.text();
    console.log('🔥 ЗАПРОС ДОШЁЛ! Метод:', request.method, 'Тело:', body.substring(0, 300));
    return new Response("OK");
  }
};
