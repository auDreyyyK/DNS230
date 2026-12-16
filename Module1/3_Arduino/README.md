
# Réveil en douceur

## Description de l'exercice

Pour cet exercice, j'ai créé un prototype de réveil lumineux à l'aide du Circuit Playground Express et de l'interface Arduino.

J'ai programmé une minuterie de 10 secondes pour simuler une nuit de sommeil. Une fois ce délai écoulé, les LED de la carte s'allument progressivement pour simuler l'éclairage de la chambre au moment du réveil.

## Intention de design

L'objectif de ce projet était d'améliorer l'expérience du réveil en proposant une transition plus douce entre le sommeil et l'éveil. Plutôt que d'allumer brusquement la lumière de la chambre lorsque le réveil sonne, celle-ci augmente progressivement en intensité afin de créer une ambiance plus agréable et moins agressive.

## Fonctionnement

J'ai utilisé la fonction `delay()` pour simuler le temps de sommeil et des boucles `for` pour augmenter progressivement l'intensité lumineuse des LED intégrées à la CPX.

## Code

[Voir le code Arduino](code.ino)
