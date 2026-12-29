
export async function onRequestGet({ env }) {
    try {
      const value = await env.MESSAGES.get("welcome_message");
  
      if (value === null) {
        return Response.json(
          { error: "Message not found" },
          { status: 404 }
        );
      }
  
      return Response.json({
        key: "welcome_message",
        value: value
      });
  
    } catch (error) {
      return Response.json(
        { error: "Unable to read KV" },
        { status: 500 }
      );
    }
  }
  