input.buttonA.onEvent(ButtonEvent.Click, function () {

})
input.touchA1.onEvent(ButtonEvent.Click, function () {

})
let nb_of_try = 0
let fourth_digit = 0
let pixel4 = 0
let third_digit = 0
let pixel3 = 0
let second_digit = 0
let pixel2 = 0
let first_digit = 0
let pixel1 = 0
let pixel_random = 0
let position = 0
light.clear()
forever(function () {
    while (position < 4) {
        pause(100)
        // A1 = chiffre 1
        if (input.touchA1.isPressed()) {
            pixel_random = Math.randomRange(0, 9)
            if (position == 0) {
                pixel1 = pixel_random
                light.setPixelColor(pixel1, 0xffff00)
                first_digit = 1
            }
            if (position == 1) {
                while (pixel_random == pixel1) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel2 = pixel_random
                light.setPixelColor(pixel2, 0xffff00)
                second_digit = 1
            }
            if (position == 2) {
                while (pixel_random == pixel1 || pixel_random == pixel2) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel3 = pixel_random
                light.setPixelColor(pixel3, 0xffff00)
                third_digit = 1
            }
            if (position == 3) {
                while (pixel_random == pixel1 || pixel_random == pixel2 || pixel_random == pixel3) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel4 = pixel_random
                light.setPixelColor(pixel4, 0xffff00)
                fourth_digit = 1
            }
            position = position + 1
            pause(300)
            while (input.touchA1.isPressed()) {
                pause(50)
            }
        }
        // A2 = chiffre 2
        if (input.touchA2.isPressed()) {
            pixel_random = Math.randomRange(0, 9)
            if (position == 0) {
                pixel1 = pixel_random
                light.setPixelColor(pixel1, 0xffff00)
                first_digit = 2
            }
            if (position == 1) {
                while (pixel_random == pixel1) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel2 = pixel_random
                light.setPixelColor(pixel2, 0xffff00)
                second_digit = 2
            }
            if (position == 2) {
                while (pixel_random == pixel1 || pixel_random == pixel2) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel3 = pixel_random
                light.setPixelColor(pixel3, 0xffff00)
                third_digit = 2
            }
            if (position == 3) {
                while (pixel_random == pixel1 || pixel_random == pixel2 || pixel_random == pixel3) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel4 = pixel_random
                light.setPixelColor(pixel4, 0xffff00)
                fourth_digit = 2
            }
            position = position + 1
            pause(300)
            while (input.touchA2.isPressed()) {
                pause(50)
            }
        }
        // A3 = chiffre 3
        if (input.touchA3.isPressed()) {
            pixel_random = Math.randomRange(0, 9)
            if (position == 0) {
                pixel1 = pixel_random
                light.setPixelColor(pixel1, 0xffff00)
                first_digit = 3
            }
            if (position == 1) {
                while (pixel_random == pixel1) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel2 = pixel_random
                light.setPixelColor(pixel2, 0xffff00)
                second_digit = 3
            }
            if (position == 2) {
                while (pixel_random == pixel1 || pixel_random == pixel2) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel3 = pixel_random
                light.setPixelColor(pixel3, 0xffff00)
                third_digit = 3
            }
            if (position == 3) {
                while (pixel_random == pixel1 || pixel_random == pixel2 || pixel_random == pixel3) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel4 = pixel_random
                light.setPixelColor(pixel4, 0xffff00)
                fourth_digit = 3
            }
            position = position + 1
            pause(300)
            while (input.touchA3.isPressed()) {
                pause(50)
            }
        }
        // A4 = chiffre 4
        if (input.touchA4.isPressed()) {
            pixel_random = Math.randomRange(0, 9)
            if (position == 0) {
                pixel1 = pixel_random
                light.setPixelColor(pixel1, 0xffff00)
                first_digit = 4
            }
            if (position == 1) {
                while (pixel_random == pixel1) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel2 = pixel_random
                light.setPixelColor(pixel2, 0xffff00)
                second_digit = 4
            }
            if (position == 2) {
                while (pixel_random == pixel1 || pixel_random == pixel2) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel3 = pixel_random
                light.setPixelColor(pixel3, 0xffff00)
                third_digit = 4
            }
            if (position == 3) {
                while (pixel_random == pixel1 || pixel_random == pixel2 || pixel_random == pixel3) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel4 = pixel_random
                light.setPixelColor(pixel4, 0xffff00)
                fourth_digit = 4
            }
            position = position + 1
            pause(300)
            while (input.touchA4.isPressed()) {
                pause(50)
            }
        }
        // A5 = chiffre 5
        if (input.touchA5.isPressed()) {
            pixel_random = Math.randomRange(0, 9)
            if (position == 0) {
                pixel1 = pixel_random
                light.setPixelColor(pixel1, 0xffff00)
                first_digit = 5
            }
            if (position == 1) {
                while (pixel_random == pixel1) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel2 = pixel_random
                light.setPixelColor(pixel2, 0xffff00)
                second_digit = 5
            }
            if (position == 2) {
                while (pixel_random == pixel1 || pixel_random == pixel2) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel3 = pixel_random
                light.setPixelColor(pixel3, 0xffff00)
                third_digit = 5
            }
            if (position == 3) {
                while (pixel_random == pixel1 || pixel_random == pixel2 || pixel_random == pixel3) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel4 = pixel_random
                light.setPixelColor(pixel4, 0xffff00)
                fourth_digit = 5
            }
            position = position + 1
            pause(300)
            while (input.touchA5.isPressed()) {
                pause(50)
            }
        }
        // A6 = chiffre 6
        if (input.touchA6.isPressed()) {
            pixel_random = Math.randomRange(0, 9)
            if (position == 0) {
                pixel1 = pixel_random
                light.setPixelColor(pixel1, 0xffff00)
                first_digit = 6
            }
            if (position == 1) {
                while (pixel_random == pixel1) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel2 = pixel_random
                light.setPixelColor(pixel2, 0xffff00)
                second_digit = 6
            }
            if (position == 2) {
                while (pixel_random == pixel1 || pixel_random == pixel2) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel3 = pixel_random
                light.setPixelColor(pixel3, 0xffff00)
                third_digit = 6
            }
            if (position == 3) {
                while (pixel_random == pixel1 || pixel_random == pixel2 || pixel_random == pixel3) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel4 = pixel_random
                light.setPixelColor(pixel4, 0xffff00)
                fourth_digit = 6
            }
            position = position + 1
            pause(300)
            while (input.touchA6.isPressed()) {
                pause(50)
            }
        }
        // A7 = chiffre 7
        if (input.touchA7.isPressed()) {
            pixel_random = Math.randomRange(0, 9)
            if (position == 0) {
                pixel1 = pixel_random
                light.setPixelColor(pixel1, 0xffff00)
                first_digit = 7
            }
            if (position == 1) {
                while (pixel_random == pixel1) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel2 = pixel_random
                light.setPixelColor(pixel2, 0xffff00)
                second_digit = 7
            }
            if (position == 2) {
                while (pixel_random == pixel1 || pixel_random == pixel2) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel3 = pixel_random
                light.setPixelColor(pixel3, 0xffff00)
                third_digit = 7
            }
            if (position == 3) {
                while (pixel_random == pixel1 || pixel_random == pixel2 || pixel_random == pixel3) {
                    pixel_random = Math.randomRange(0, 9)
                }
                pixel4 = pixel_random
                light.setPixelColor(pixel4, 0xffff00)
                fourth_digit = 7
            }
            position = position + 1
            pause(300)
            while (input.touchA7.isPressed()) {
                pause(50)
            }
        }
    }
    // Vérification du code : 7541
    if (first_digit == 7 && second_digit == 5 && third_digit == 4 && fourth_digit == 1) {
        // Code correct
        nb_of_try = 0
        light.setAll(0x00ff00)
        music.magicWand.play()
        pause(2000)
    } else {
        // Code incorrect
        nb_of_try = nb_of_try + 1
        light.setAll(0xff0000)
        pause(1000)
        light.clear()
        // Après 3 mauvaises tentatives
        if (nb_of_try == 3) {
            for (let i = 0; i < 5; i++) {
                light.setAll(0xff0000)
                music.wawawawaa.play()
                pause(200)
                light.clear()
                pause(200)
            }
            nb_of_try = 0
        }
    }
    // Réinitialiser
    position = 0
    first_digit = 0
    second_digit = 0
    third_digit = 0
    fourth_digit = 0
    pixel1 = 0
    pixel2 = 0
    pixel3 = 0
    pixel4 = 0
    light.clear()
})
