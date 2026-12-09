import { onRequestGet, onRequestOptions, onRequestPost } from "../functions/api/appointment-chat.js";

export default {
  async fetch(request) {
    const context = { request, env: process.env };
    if (request.method === "GET") return onRequestGet(context);
    if (request.method === "POST") return onRequestPost(context);
    if (request.method === "OPTIONS") return onRequestOptions(context);
    return new Response("Method not allowed", { status: 405 });
  }
};
