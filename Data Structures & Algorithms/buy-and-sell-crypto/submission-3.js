class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
    let lowest = Infinity;
    let profit = 0;
    let max = 0;
    for (let i = 0; i < prices.length; i++) {
        if (prices[i] < lowest ) {
            lowest = prices[i];
        }
        else if(prices[i] > lowest ){
            const profit = prices[i] - lowest;
            if (profit > max) {
                max = profit;
            }
        }
    }
    return max
    }
}
