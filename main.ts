const TOKEN = "8793496559:AAHqZC5N6l-AU7IzCpmRULvM_wehslJCRdE";

Deno.serve(async (req) => {
  const update = await req.json();

  const chatId = update.message?.chat?.id;
  const text = update.message?.text;

  if (chatId && text) {
    await fetch(
      `https://api.telegram.org/bot${TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: `You said: ${text}`,
        }),
      },
    );
  }

  return new Response("OK");
});