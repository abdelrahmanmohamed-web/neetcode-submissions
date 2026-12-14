class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
    let highest = {
        day: 0,
        price: 0,
        };
    let lowest = {
        day: 0,
        price: 100,
        };
    let profit = 0;
    let max = 0;
    for (let i = 0; i < prices.length; i++) {
        if (prices[i] < lowest.price ) {
            lowest.price = prices[i];
            lowest.day = i;
            highest.price = 0;
            highest.day = i;
        }
        else if(prices[i] > highest.price ){
            highest.price = prices[i];
            highest.day = i;
        }
        profit = highest.price - lowest.price;
        if (profit > max) {
        max = profit;
        }
    }
    return max
    }
}
