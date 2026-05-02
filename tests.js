const _chai = typeof require !== 'undefined' ? require('chai') : chai;
const _game = typeof require !== 'undefined'
    ? require('./game.js')
    : { createGame, makeGuess, GAME_CONFIG };

const expect = _chai.expect;
const { createGame, makeGuess, GAME_CONFIG } = _game;

describe('createGame', () => {
    it('creates a playing game with zero attempts', () => {
        const game = createGame(25);
        expect(game.status).to.equal('playing');
        expect(game.attempts).to.equal(0);
    });
    it('throws RangeError for secret below minimum', () => {
        expect(() => createGame(0)).to.throw(RangeError);
    });
    it('throws RangeError for secret above maximum', () => {
        expect(() => createGame(51)).to.throw(RangeError);
    });
    it('throws for non-integer secret', () => {
        expect(() => createGame(3.5)).to.throw(RangeError);
    });
    it('accepts the minimum boundary value', () => {
        expect(() => createGame(GAME_CONFIG.minNumber)).not.to.throw();
    });
    it('accepts the maximum boundary value', () => {
        expect(() => createGame(GAME_CONFIG.maxNumber)).not.to.throw();
    });
});

describe('makeGuess', () => {
    it('returns too_low when guess is below secret', () => {
        expect(makeGuess(createGame(30), 20)).to.equal('too_low');
    });
    it('returns too_high when guess is above secret', () => {
        expect(makeGuess(createGame(30), 40)).to.equal('too_high');
    });
    it('returns correct when guess matches secret', () => {
        expect(makeGuess(createGame(30), 30)).to.equal('correct');
    });
    it('sets status to won on correct guess', () => {
        const game = createGame(30);
        makeGuess(game, 30);
        expect(game.status).to.equal('won');
    });
    it('sets status to lost after max attempts with no correct guess', () => {
        const game = createGame(30);
        for (let i = 0; i < GAME_CONFIG.maxAttempts; i++) makeGuess(game, 1);
        expect(game.status).to.equal('lost');
    });
    it('counts attempts correctly', () => {
        const game = createGame(30);
        makeGuess(game, 10);
        makeGuess(game, 20);
        expect(game.attempts).to.equal(2);
    });
    it('throws RangeError for guess below minimum', () => {
        expect(() => makeGuess(createGame(30), 0)).to.throw(RangeError);
    });
    it('throws RangeError for guess above maximum', () => {
        expect(() => makeGuess(createGame(30), 51)).to.throw(RangeError);
    });
    it('throws Error when game is already won', () => {
        const game = createGame(30);
        makeGuess(game, 30);
        expect(() => makeGuess(game, 25)).to.throw(Error);
    });
    it('throws Error when game is already lost', () => {
        const game = createGame(30);
        for (let i = 0; i < GAME_CONFIG.maxAttempts; i++) makeGuess(game, 1);
        expect(() => makeGuess(game, 25)).to.throw(Error);
    });
    it('game remains playing while attempts remain and guess is wrong', () => {
        const game = createGame(30);
        makeGuess(game, 10);
        expect(game.status).to.equal('playing');
    });
});
