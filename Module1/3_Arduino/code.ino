#include <Adafruit_CircuitPlayground.h>

void setup() {
  CircuitPlayground.begin();

  // Éteindre les LED
  CircuitPlayground.clearPixels();

  // Simuler la nuit pendant 10 secondes
  delay(10000);

  // Augmenter progressivement la lumière
  for (int i = 0; i <= 255; i++) {

    for (int led = 0; led < 10; led++) {
      CircuitPlayground.setPixelColor(
        led, i, i / 2, i / 8
      );
    }

    delay(40);
  }
}

void loop() {
  // Les lumières restent allumées
}
