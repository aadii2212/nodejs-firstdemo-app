
const test = require('node:test');
const assert = require('node:assert/strict');

test('Application message should be correct', () => {

    const message = 'Hello! My first DevOps CI/CD project.';

    assert.strictEqual(
        message,
        'Hello! My first DevOps CI/CD project.'
    );

});
