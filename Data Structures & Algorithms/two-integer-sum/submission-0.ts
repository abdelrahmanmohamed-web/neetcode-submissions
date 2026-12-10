class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let result: number[] = []

        for(let i = 0; i < nums.length; i++) {
            for(let j = i+1; j < nums.length; j++) {
                if(nums.at(i) + nums.at(j) == target) {
                    return [i, j]
                }
            }
        }
        
        return result;
    }
}
