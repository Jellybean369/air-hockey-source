// The reserve puck
radio.onReceivedNumber(function (receivedNumber) {
    resevo = receivedNumber
    sprite.delete()
    game.resume()
    sprite = game.createSprite(resevo, 1)
})
// Basic paddle logic
input.onButtonPressed(Button.A, function () {
    paddle.move(-1)
    paddle_2.move(-1)
})
// Causes the puck to reappear
function Puck () {
    game.resume()
    starto += 1
    sprite = game.createSprite(2, 2)
}
function Paddle () {
    paddle = game.createSprite(2, 4)
    paddle.set(LedSpriteProperty.Brightness, 50)
    paddle_2 = game.createSprite(3, 4)
    paddle_2.set(LedSpriteProperty.Brightness, 50)
}
input.onButtonPressed(Button.B, function () {
    paddle.move(1)
    paddle_2.move(1)
})
let paddle_2: game.LedSprite = null
let paddle: game.LedSprite = null
let sprite: game.LedSprite = null
let resevo = 0
resevo = 0
let sendo = 0
let starto = 0
radio.setGroup(2)
Paddle()
Puck()
game.setScore(0)
loops.everyInterval(500, function () {
    pauseUntil(() => starto == 1)
    sprite.move(1)
})
basic.forever(function () {
    pauseUntil(() => starto == 1)
    if (sprite.isTouchingEdge()) {
        sprite.turn(Direction.Right, 45)
    }
    if (sprite.get(LedSpriteProperty.Y) == 4 && !(sprite.isTouching(paddle) || sprite.isTouching(paddle_2))) {
        game.addScore(1)
        starto = 0
        sprite.delete()
        game.pause()
        Puck()
    }
    if (game.score() == 5) {
        game.gameOver()
    }
    // Code that sends where the puck is on the x axis
    if (sprite.get(LedSpriteProperty.Y) == 0) {
        sendo = sprite.get(LedSpriteProperty.X)
        sprite.set(LedSpriteProperty.Y, 2)
        radio.sendNumber(sendo)
        sprite.delete()
        game.pause()
    }
})
// Edge bounce
basic.forever(function () {
    pauseUntil(() => starto == 1)
    sprite.ifOnEdgeBounce()
})
basic.forever(function () {
    pauseUntil(() => sprite.isTouching(paddle))
    sprite.change(LedSpriteProperty.Y, -1)
})
basic.forever(function () {
    pauseUntil(() => sprite.isTouching(paddle_2))
    sprite.change(LedSpriteProperty.Y, -1)
})
