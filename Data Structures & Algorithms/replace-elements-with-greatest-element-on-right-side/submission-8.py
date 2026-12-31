class Solution:
    def replaceElements(self, arr: List[int]) -> List[int]:
        n = len(arr)
        new_arr = [0] * n
        last_element = -1
        for i in range(n-1,-1,-1):
            new_arr[i] = last_element
            last_element = max(arr[i],last_element)
        return new_arr