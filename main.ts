radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        pins.digitalWritePin(DigitalPin.P0, 1)
    }
    if (receivedNumber == 2) {
        pins.digitalWritePin(DigitalPin.P0, 0)
    }
})
radio.setGroup(1)
basic.forever(function () {
	
})
