class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let count = 0
        let result = 0
        for(let num of nums) {
            num == 1 ? count++ : count = 0
            result = Math.max(result,count)
        }
        return result
    }
}
