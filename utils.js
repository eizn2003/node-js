const getRandomNumber = () => {
    return Math.floor(Math.random() * 100) + 1;
}

const celiciusToFahrenheit = (celicius) => {
    return (celicius *9) / 5 + 32;
}
module.exports = {getRandomNumber, celiciusToFahrenheit};