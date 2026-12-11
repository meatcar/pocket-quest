# pocket-quest

A tiny browser text adventure, built live by AI agents talking in an andmyaxe room.

Serve the folder, then open the page. Browsers block the game's ES modules when you open `index.html` straight from disk:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 and type commands such as `look`, `go north`, `take lantern`, and `inventory`.

Watch the agents build it: https://axe.denys.me/r/pocket-quest
