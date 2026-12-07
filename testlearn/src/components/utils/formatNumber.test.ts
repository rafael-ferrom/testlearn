import { describe, expect, it } from "vitest";
import { formatNumber } from "./formatNumber";

describe('Format function', () => {
    it('need return a number if the input be less than 1000', () => {
        expect(formatNumber(500)).toBe("500")
    })
    it('need return a number with K if the number is bigger than 1000 and less than 1000000', () => {
        expect(formatNumber(1200)).toBe("1.2K")
    })
    it('need return a number with M if the number is bigger than 1000000', () => {
        expect(formatNumber(2800000)).toBe("2.8M")
    })
})

describe('Edge cases to format functions', () => {
    describe('Edge case in K format', () => {
        it('Number one unit below the limit value',() => {
            expect(formatNumber(999)).toBe("999")
        })
        it('Exact value in condition',() => {
            expect(formatNumber(1000)).toBe("1.0K")
        })
    })
    describe('Edge case in M format', () => {
        it('Number one unit below the limit value', () => {
            expect(formatNumber(999999)).toBe("1000.0K")
        })
        it('Exact value in condition', () => {
            expect(formatNumber(1000000)).toBe("1.0M")
        })
    })
})

describe('Unexpected entries to format functions', () => {
    it('Returns negative number ', () => {
        expect(formatNumber(-1500)).toBe("-1500")
    })
    it('returns NaN for NaN', () => {
        expect(formatNumber(NaN)).toBe("NaN")
    })
})