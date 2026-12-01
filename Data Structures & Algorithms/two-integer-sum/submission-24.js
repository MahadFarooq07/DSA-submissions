class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let right = nums.length -1
        let left = 0

        while(left != right){
            let sum  = nums[left] + nums[right]
            if(sum > target){
                right--
            } else if(sum < target){
                left++
            } else if(sum === target){
                return [left, right]
            }
        }

        return []

    }
}
