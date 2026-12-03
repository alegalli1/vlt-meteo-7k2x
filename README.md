# Volo Libero Ticino

Applicazione statica (un solo file HTML, nessun server) per consultare vento misurato, previsioni e **termiche** sui decolli di volo libero in Ticino.

- Apri `index.html` in un browser, oppure la pagina GitHub Pages di questo archivio. Si può aggiungere alla schermata Home (PWA).
- Sezioni: vento misurato adesso, semaforo di volo per decollo e giorno, **termiche** (intensità stimata, tetto, base cumuli, finestra migliore), Föhn.
- Dati meteo in tempo reale da Open-Meteo (ICON-CH1/CH2, ICON-D2, ECMWF IFS, GFS), winds.mobi e MeteoSvizzera (dati aperti). Il service worker memorizza solo i file dell'app, mai i dati meteo.
- Metodo, formule e limiti sono descritti nell'app (“Come funziona la valutazione”, “Termiche: formule e limiti”).

Strumento di supporto: non sostituisce il giudizio del pilota, i bollettini ufficiali, le stazioni al decollo né il DABS.
