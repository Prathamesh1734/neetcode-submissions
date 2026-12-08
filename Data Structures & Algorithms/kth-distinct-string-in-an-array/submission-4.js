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
        let res = []
        for(let [key,count] of map) {
            if(count === 1) {
                res.push(key)
            }
            console.log(res)
        }
        return res[k-1] || ""
    }
}
