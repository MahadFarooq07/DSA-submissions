class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map =  new Map()
        let output = []

        //build frequcy map

        for(const num of nums){
            map.set(num, (map.get(num) || 0) + 1)
        }
        //3:3
        let buckets = []
        for(let i = 0; i<=nums.length;i++){
            buckets.push([])
        }

        //frequcy:number

        for(const [num,freq] of map){
            buckets[freq].push(num)
        }

        let results = []

        for(let i = buckets.length - 1; i>=0;i--){
            for(const num of buckets[i]){

            results.push(num)
            if(results.length === k){
                return results
            }
            }


        }

        return []

    }
}
