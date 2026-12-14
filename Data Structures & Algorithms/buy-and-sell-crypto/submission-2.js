class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
    let highest = 0;
    let lowest = Infinity;
    let profit = 0;
    let max = 0;
    for (let i = 0; i < prices.length; i++) {
        if (prices[i] < lowest ) {
            lowest = prices[i];
            highest = 0;
        }
        if(prices[i] > highest ){
            highest = prices[i];
        }
        profit = highest - lowest;
        if (profit > max) {
            max = profit;
        }
    }
    return max
    }
}
