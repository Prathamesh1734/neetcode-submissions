class Solution:
    def findMaxConsecutiveOnes(self, nums: List[int]) -> int:
        res = count = 0
        for num in nums:
            count = count + 1 if num else 0
            res = max(count,res)
        return res

           
        