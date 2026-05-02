const GAME_CONFIG = {
    minNumber: 1,
    maxNumber: 50,
    maxAttempts: 5
};

function createGame(secret) {
    const { minNumber, maxNumber } = GAME_CONFIG;
    if (!Number.isInteger(secret) || secret < minNumber || secret > maxNumber) {
        throw new RangeError(`Secret must be an integer between ${minNumber} and ${maxNumber}`);
    }
    return { secret, attempts: 0, status: 'playing' };
}

function makeGuess(game, guess) {
    const { minNumber, maxNumber, maxAttempts } = GAME_CONFIG;
    if (game.status !== 'playing') throw new Error('Game is already over');
    if (!Number.isInteger(guess) || guess < minNumber || guess > maxNumber) {
        throw new RangeError(`Guess must be an integer between ${minNumber} and ${maxNumber}`);
    }
    game.attempts++;
    if (guess === game.secret) { game.status = 'won'; return 'correct'; }
    if (game.attempts >= maxAttempts) game.status = 'lost';
    return guess < game.secret ? 'too_low' : 'too_high';
}

if (typeof module !== 'undefined') module.exports = { createGame, makeGuess, GAME_CONFIG };
