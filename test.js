/**
 * Native Node.js testing suite for Lab 2
 * @file 'test.js'
 * @author 'Yesin Qasem'
 */

import { describe, it} from 'node:test';
import assert from 'node:assert/strict';
import * as math from './math.js';
import * as strings from './strings.js';
import * as arrays from './arrays.js';

describe('Math Module', () => {
    describe('Basic arithmetic', () => {
        it('should add two numbers correctly', () => {
            assert.equal(math.add(5, 3), 8);
        });

        it('should throw error when dividing by zero', () => {
            assert.throws(() => math.divide(10,0), /Cannot divide by zero/);
        });

        it('should throw new error when adding strings', () => {
            assert.throws(() => math.add("two", "five"), /Cannot add strings!/);
        });
    });
});

describe('Advanced oeprations', () => {
    it('should calculate power correctly', () => {
        assert.equal(math.power(2,8), 256);
    });

    it('should throw error for negative square root', () => {
        assert.throws(() => math.sqrt(-4), /Cannot calculate square root of negative number/);
    });
});

describe('String Module', () => {
    describe('String manipulation', () => {
        it('Should reverse strings correctly', () => {
            assert.equal(strings.reverse('hello'), 'olleh');
        });

        it('Should throw new error for non-string input to reverse', () => {
            assert.throws(() => strings.reverse(123), /Input must be a string/);
        });
    });
});

describe('Array Module', () => {
    describe ('Array calculations', () => {
        it('should sum array elements correctly', () => {
            assert.equal(arrays.sum([1,2,3,4,5]), 15);
            assert.equal(arrays.sum([]), 0);
        });

        it('Should throw error for empty array average', () => {
            assert.throws(() => arrays.average([]), /Input must be a non-empty array/);
        });
    });
});

