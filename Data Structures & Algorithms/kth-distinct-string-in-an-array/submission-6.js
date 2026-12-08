class Solution {
    /**
     * @param {string[]} arr
     * @param {number} k
     * @return {string}
     */
    kthDistinct(arr, k) {
        let map = new Map()
        for(let e of arr) {
            map.set(e,(map.get(e) || 0)+1)
        }
      
        for(let [key,count] of map) {
            if(count === 1) {
                k--
                if(k === 0) return key
             }
        }
       return ""
    }
}
