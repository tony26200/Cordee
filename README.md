# Cordée

Salon de groupe dans le navigateur, pensé pour le vélo et le ski : chacun ajoute ses MP3, n'importe qui lance un morceau et tout le monde l'entend en même temps. On se parle par-dessus.
Hébergé sur Cloudflare Workers : aucun serveur ni PC à laisser allumé.

## Mise en ligne, sans rien installer

Tout se fait dans le navigateur, avec deux comptes gratuits : GitHub (garde le code) et Cloudflare (fait tourner l'appli).

1. **GitHub** : créer un dépôt privé nommé `cordee`, puis « uploading an existing file ». Décompresser le zip, ouvrir le dossier, tout sélectionner (Ctrl+A) et glisser dans la page. `package.json` doit apparaître à la racine du dépôt. Valider avec « Commit changes ».
2. **Cloudflare** : Workers & Pages, Create application, Import a repository, choisir `cordee`. Garder le nom `cordee` et la commande `npx wrangler deploy`, puis lancer le déploiement.
3. **Code de création** : dans le Worker `cordee`, Settings, Variables and Secrets, ajouter un secret `CREATE_CODE` avec un code de 12 caractères ou plus. Il sera demandé pour ouvrir un salon.
4. Ouvrir l'adresse `https://cordee.….workers.dev` affichée sur la page du Worker.

L'adresse est fixe. Remplacer un fichier dans GitHub redéploie l'appli toute seule ; les salons et morceaux sont conservés.

## Voix en 4G/5G : relais TURN

Sans relais, la voix échoue souvent entre deux téléphones en 4G/5G. La musique n'est pas concernée.
Dans Cloudflare, section Realtime, créer une clé TURN, puis ajouter deux secrets au Worker `cordee` : `TURN_KEY_ID` (identifiant) et `TURN_API_TOKEN` (jeton).

## Avant la sortie (en Wi-Fi)

1. Rejoindre le salon par le lien ou le QR code.
2. « Ajouter mes MP3 » : fichiers MP3, M4A, AAC, WAV ou FLAC présents sur le téléphone ou le PC. MP3 ou M4A de préférence.
3. « Tout télécharger » sur chaque téléphone.
4. Toucher « Ma chanson » à côté de son titre préféré.
5. Brancher le casque ou les lunettes, puis « Mettre en poche » et accepter le micro.

Les titres téléchargés dans les applis Deezer ou Spotify sont protégés et ne sont pas des fichiers utilisables ici.

## Pendant la sortie

| Geste au casque ou aux lunettes | Effet |
|---|---|
| 1 tape | Parler. Un bip aigu : parle. Le micro se ferme seul après un silence (bip grave). |
| 2 tapes | Morceau suivant, pour tout le monde |
| 3 tapes | Ma chanson, pour tout le monde |

Ce sont les touches lecture/pause, suivant et précédent : selon le modèle, il faut parfois les régler dans l'appli du casque.

- Ne pas verrouiller le téléphone : le mode poche garde un écran noir qui ignore les touches.
- Sans réseau, la musique continue et chaque téléphone enchaîne les morceaux téléchargés. La voix revient avec le réseau.
- Karaoké : le chanteur touche « Je chante », les autres « J'écoute » ; leur musique se cale sur sa voix.
- Côte à côte sans casque : décocher « Entendre les voix » pour éviter l'écho.

## Limites

- Quand le micro d'un casque Bluetooth est actif, la musique passe un instant en qualité téléphone.
- L'écran reste allumé (noir) : prévoir la batterie, surtout par grand froid.
- Si le casque se déconnecte, la musique s'arrête sur ce téléphone au lieu de passer sur le haut-parleur. Toucher l'écran pour la relancer.
- iPhone : le navigateur interdit de baisser le volume, la musique est donc coupée brièvement quand quelqu'un parle.
- 10 personnes par salon.
- Offre gratuite Cloudflare : 5 Go de morceaux au total et environ 28 heures de salon occupé par jour.
- Un salon sans visite pendant 30 jours est supprimé avec ses morceaux (`KEEP_DAYS` dans `wrangler.jsonc`).

## Sécurité

- Seul le détenteur du code de création ouvre un salon. Quiconque a le lien d'un salon peut y entrer, ajouter et retirer des morceaux : ne pas le publier.
- La voix est chiffrée de téléphone à téléphone (DTLS-SRTP).
- N'ajouter que des morceaux que vous avez le droit de partager.

## Organisation

- `src/worker.js` : API, salons, horloge, file, stockage
- `public/` : interface, synchronisation, micro, voix
- `wrangler.jsonc` : configuration Cloudflare et limites

Essai local : créer `.dev.vars` avec `CREATE_CODE=…`, puis `npm run dev`.
Diagnostic : `cordee.info` dans la console du navigateur.
