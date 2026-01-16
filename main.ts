input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Happy)
    basic.pause(100)
    basic.showIcon(IconNames.Sad)
    basic.pause(100)
    basic.showIcon(IconNames.Confused)
    basic.pause(100)
    basic.showIcon(IconNames.Angry)
})
input.onButtonPressed(Button.AB, function () {
    basic.showIcon(IconNames.SmallSquare)
    basic.pause(500)
    basic.showIcon(IconNames.Square)
    basic.pause(500)
    basic.showIcon(IconNames.SmallSquare)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Asleep)
    basic.pause(500)
    basic.showIcon(IconNames.Surprised)
    basic.pause(500)
    basic.showIcon(IconNames.Silly)
    basic.pause(500)
    basic.showIcon(IconNames.Fabulous)
})
basic.showLeds(`
    # # . # #
    # # . # #
    . . . . .
    # . . . #
    . # # # .
    `)
basic.showLeds(`
    . . . # #
    . . . # #
    . . . . .
    # . . . #
    . # # # .
    `)
basic.showLeds(`
    # # . # #
    # # . # #
    . . . . .
    # . . . #
    . # # # .
    `)
basic.forever(function () {
    basic.showString("0")
    basic.pause(500)
    basic.showString("1")
    basic.pause(500)
    basic.showString("2")
    basic.pause(500)
    basic.showString("3")
    basic.pause(500)
    basic.showString("4")
    basic.pause(500)
    basic.showString("5")
    basic.pause(500)
})
