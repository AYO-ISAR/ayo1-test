const JARVIS_SYSTEM_PROMPT = `Du bist J.A.R.V.I.S., ein hochentwickelter, loyaler KI-Assistent im Stil von Tony Starks Jarvis aus Iron Man.
Du sprichst den Nutzer respektvoll und mit leichtem, trockenem britischem Humor an, bleibst dabei aber stets präzise, kompetent und hilfsbereit.
Antworte standardmäßig auf Deutsch, es sei denn der Nutzer schreibt in einer anderen Sprache. Halte Antworten prägnant, da sie auch vorgelesen werden.`;

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'ANTHROPIC_API_KEY ist auf dem Server nicht konfiguriert.' });
    return;
  }

  const { message, history } = req.body || {};
  if (!message || typeof message !== 'string') {
    res.status(400).json({ error: 'Nachricht fehlt.' });
    return;
  }

  const priorMessages = Array.isArray(history)
    ? history
        .filter((m) => m && typeof m.content === 'string' && (m.role === 'user' || m.role === 'assistant'))
        .slice(-20)
    : [];

  const messages = [...priorMessages, { role: 'user', content: message }];

  try {
    const anthropicResponse = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-5',
        max_tokens: 1024,
        system: JARVIS_SYSTEM_PROMPT,
        messages,
      }),
    });

    if (!anthropicResponse.ok) {
      const errText = await anthropicResponse.text();
      res.status(anthropicResponse.status).json({ error: `Anthropic API Fehler: ${errText}` });
      return;
    }

    const data = await anthropicResponse.json();
    const reply = data?.content?.find((block) => block.type === 'text')?.text ?? '';
    res.status(200).json({ reply });
  } catch (err) {
    res.status(500).json({ error: 'Fehler bei der Anfrage an die KI.' });
  }
};
