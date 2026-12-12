# Recall Loop

A local active-recall practice deck. Learners try to answer a card before revealing its answer. A missed card returns later in the current session. The session records how many cards were understood and how many needed another attempt.

## Run and test

Serve this folder with `python3 -m http.server 8080`, then open http://localhost:8080. Run `node --test practice.test.mjs` using Node.js 22 or later.

Use the sample cards or add a question and answer, then start a practice round. Reveal an answer and select **Try again later** to send that card to the back of the queue. The deck is saved to local browser storage. Practice progress resets when a new round starts.

## Devpost draft

**Track:** Student Wellbeing and Productivity  
**Built with:** JavaScript, HTML, CSS

Students reviewing notes can reread familiar material without discovering what they still need to practice. Recall Loop keeps the answer hidden until the student asks to reveal it and puts missed cards back in the session so there’s a chance to try again.

Browser checks covered loading a deck, revealing an answer, retrying and finishing a session. The automated check verifies queue order, score updates and that the original deck is preserved. Sample cards use original example text. AI assistance was used to draft, implement and test the project.
