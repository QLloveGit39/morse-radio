enum RadioMessage {
    dot = 4070,
    dash = 43961,
    message1 = 49434,
    Start = 56380,
    gay = 58850,
    slash = 60647
}
// Lắc để xem chuỗi đang gom dở; chạm logo hoặc nhấn A+B liên tục để chốt
input.onGesture(Gesture.Shake, function () {
    if (chuoiMorse.length > 0) {
        basic.showString(chuoiMorse)
    } else {
        basic.showString("EMPTY")
    }
})
// Gán 3 chân cảm ứng P0, P1, P2 cho Morse Radio
input.onPinPressed(TouchPin.P0, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
    radio.sendMessage(RadioMessage.dot)
})
function chotVaHienThiKyTu () {
    if (chuoiMorse.length == 0) {
        basic.showString(" ")
        return
    }
    kyTu = dichMorse(chuoiMorse)
    if (kyTu == "?") {
        // Không khớp bảng chuẩn thì hiện chuỗi . và - để bạn tự đọc
        basic.showString(chuoiMorse)
    } else {
        basic.showString(kyTu)
    }
    chuoiMorse = ""
}
radio.onReceivedMessage(RadioMessage.dot, function () {
    chuoiMorse = "" + chuoiMorse + "."
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
})
input.onButtonPressed(Button.A, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
    radio.sendMessage(RadioMessage.dot)
})
input.onPinPressed(TouchPin.P2, function () {
    music.play(music.tonePlayable(988, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
    radio.sendMessage(RadioMessage.slash)
})
radio.onReceivedMessage(RadioMessage.dash, function () {
    chuoiMorse = "" + chuoiMorse + "-"
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    basic.showLeds(`
        . . . . .
        . . . . .
        . # # # .
        . . . . .
        . . . . .
        `)
})
radio.onReceivedMessage(RadioMessage.Start, function () {
    chuoiMorse = ""
    music.play(music.stringPlayable("D E F E F G F G ", 167), music.PlaybackMode.InBackground)
    basic.showString("Activating...")
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.AB, function () {
    music.play(music.tonePlayable(988, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
    radio.sendMessage(RadioMessage.slash)
})
input.onButtonPressed(Button.B, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    radio.sendMessage(RadioMessage.dash)
})
input.onPinPressed(TouchPin.P1, function () {
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.InBackground)
    radio.sendMessage(RadioMessage.dash)
})
function dichMorse (code: string) {
    if (code == ".-") {
        return "A"
    }
    if (code == "-...") {
        return "B"
    }
    if (code == "-.-.") {
        return "C"
    }
    if (code == "-..") {
        return "D"
    }
    if (code == ".") {
        return "E"
    }
    if (code == "..-.") {
        return "F"
    }
    if (code == "--.") {
        return "G"
    }
    if (code == "....") {
        return "H"
    }
    if (code == "..") {
        return "I"
    }
    if (code == ".---") {
        return "J"
    }
    if (code == "-.-") {
        return "K"
    }
    if (code == ".-..") {
        return "L"
    }
    if (code == "--") {
        return "M"
    }
    if (code == "-.") {
        return "N"
    }
    if (code == "---") {
        return "O"
    }
    if (code == ".--.") {
        return "P"
    }
    if (code == "--.-") {
        return "Q"
    }
    if (code == ".-.") {
        return "R"
    }
    if (code == "...") {
        return "S"
    }
    if (code == "-") {
        return "T"
    }
    if (code == "..-") {
        return "U"
    }
    if (code == "...-") {
        return "V"
    }
    if (code == ".--") {
        return "W"
    }
    if (code == "-..-") {
        return "X"
    }
    if (code == "-.--") {
        return "Y"
    }
    if (code == "--..") {
        return "Z"
    }
    if (code == "-----") {
        return "0"
    }
    if (code == ".----") {
        return "1"
    }
    if (code == "..---") {
        return "2"
    }
    if (code == "...--") {
        return "3"
    }
    if (code == "....-") {
        return "4"
    }
    if (code == ".....") {
        return "5"
    }
    if (code == "-....") {
        return "6"
    }
    if (code == "--...") {
        return "7"
    }
    if (code == "---..") {
        return "8"
    }
    if (code == "----.") {
        return "9"
    }
    if (code == "-..-.") {
        return "/"
    }
    return "?"
}
radio.onReceivedMessage(RadioMessage.slash, function () {
    music.play(music.tonePlayable(988, music.beat(BeatFraction.Quarter)), music.PlaybackMode.InBackground)
    basic.showLeds(`
        . . . . .
        . . . # .
        . . # . .
        . # . . .
        . . . . .
        `)
    chotVaHienThiKyTu()
})
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    basic.showString("Sending...")
    radio.sendMessage(RadioMessage.Start)
    images.createBigImage(`
        . . . . . . . . . .
        # . # # . # # . # #
        . # . . # . . # . .
        # . # # . # # . # #
        . . . . . . . . . .
        `).scrollImage(1, 200)
})
let kyTu = ""
let chuoiMorse = ""
radio.setGroup(1)
