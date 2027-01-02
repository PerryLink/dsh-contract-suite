# dsh-contract-suite

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**Suite d'installation seule pour les opérations contractuelles sur DeepSeek Harness : installe en une commande les versions épinglées de `dsh-legal-intake` et `dsh-legal-clause` avec auto-vérification hors ligne.**

![Carte plugin dsh-contract-suite](docs/assets/dsh-contract-suite-plugins-card-2026-12-13.png)

DSH `>=0.4.0-rc.1 <0.5.0-0` (compatible avec PTC `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apache-2.0

## Présentation

`dsh-contract-suite` est un **bundle d'installation seule** qui installe et épingle `dsh-legal-intake` (`0.2.2`) et `dsh-legal-clause` (`0.2.3`) dans un même profil DeepSeek Harness. La suite n'enregistre aucun outil, ne lit aucun contrat, n'effectue aucun appel réseau ni modèle, et vérifie hors ligne `2/2 resolved`.

## Démarrage rapide

1. Installez la suite :

```sh
dsh plugin --profile <profile> add dsh-contract-suite
```

2. Exécutez l'auto-vérification hors ligne :

```sh
node samples/quickstart/run.mjs
```

> **Note** : La suite n'enregistre aucun outil propre ; sa désinstallation ne supprime pas les deux plugins membres.

![Sortie démarrage rapide dsh-contract-suite](docs/assets/quickstart.png)

Désinstallation : `dsh plugin --profile <profile> remove dsh-contract-suite`.

## Fonctionnalités clés

- **Installation en une commande** : Déploie conjointement `dsh-legal-intake` et `dsh-legal-clause`.
- **Épinglage exact des versions** : Signale toute dérive via `E_SUITE_VERSION_MISMATCH`.
- **Réconciliation bidirectionnelle** : Contrôle `cordis.patch.yml` face à `dependencies` (`E_SUITE_PATCH_MISMATCH`).
- **Zéro outil & contrôle hors ligne** : Lit uniquement 3 fichiers locaux sans écriture ni réseau.

## Fonctionnement

![Diagramme de réconciliation dsh-contract-suite](docs/assets/dsh-contract-suite-flow-v5-light.svg)

L'hôte applique `cordis.patch.yml` pour insérer les deux membres, puis l'auto-vérification confirme la cohérence entre le patch, les dépendances épinglées et les versions résolues (`2/2 resolved`).

## Commandes, outils et interface

Aucun outil runtime propre ; les outils sont fournis par les plugins membres :

| Membre / Script | Version / Commande | Rôle |
|---|---|---|
| `dsh-legal-intake` | `0.2.2` | Réception et tri des demandes juridiques |
| `dsh-legal-clause` | `0.2.3` | Arbre de clauses et contrôle Playbook |
| Auto-vérification | `node samples/quickstart/run.mjs --check` | Compare la résolution au JSON de référence |
| Vérification suite | `pnpm run check` | Vérifie les versions publiées des membres |

## Configuration

Aucune clé de configuration propre. Voir [docs/configuration.md](docs/configuration.md) pour le manifeste de patch et les codes d'erreur.

```yaml
- insert:
    - id: dsh-legal-intake
      name: dsh-legal-intake
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

## Limites de sécurité, permissions et limitations connues

- **Zéro écriture & zéro réseau** : Ne lit aucun contrat client et ne fait aucun appel réseau ou modèle.
- **Périmètre** : Assemblage et épinglage uniquement ; installez un membre directement si vous n'en voulez qu'un.

## Compatibilité

- **DeepSeek Harness** : `>=0.4.0-rc.1 <0.5.0-0` (compatible avec PTC `0.4.1-alpha.1`)
- **Node.js** : `^24.22.3 || >=26.13.1` (ESM pur, sans build)
- **Dépendances épinglées** : `dsh-legal-intake@0.2.2`, `dsh-legal-clause@0.2.3`

## Extensions et usage avancé

Exécutez `node samples/quickstart/run.mjs --json` pour une sortie JSON ou `node scripts/acceptance.mjs` pour rejouer `ACCEPTANCE.csv`.

## FAQ

- **Pourquoi aucun outil ne s'appelle `dsh-contract-suite` ?**
  C'est un bundle d'installation seule ; les outils viennent des deux plugins membres.
- **Puis-je mettre à jour un seul membre séparément ?**
  Non recommandé (`E_SUITE_VERSION_MISMATCH`) ; attendez une nouvelle version de la suite.
- **La désinstallation supprime-t-elle les membres ?**
  Non, les membres restent indépendants.

## Écosystème et interopérabilité

Regroupe `dsh-legal-intake` et `dsh-legal-clause` et complète `dsh-contract-renewal` et `dsh-docx-redline`. Catalogue complet dans [docs/family.md](docs/family.md).

## Développement et licence

- Vérification locale : `pnpm test`, `pnpm run quickstart`, `pnpm run gate`, `pnpm run check:readmes`
- Licence : Apache-2.0 ([LICENSE](LICENSE))
