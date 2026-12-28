class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */    
    combinationSum(nums, target) {
        const res = [];
        //Make sure its sorted
        nums.sort((a, b) => a - b);
        // This is the function version you can do this recursivly

        
        // i = 0, curr = [], total = 0
        const dfs = (i, cur, total) => {
            //Spread the values of curr if they equal the target (how we acc push to output)
            if (total === target) {
                res.push([...cur]);
                return;
            }
            // Itteriate through the rest of the array [Used this value, X, X, X] <- only going to use X's now
            for (let j = i; j < nums.length; j++) {
                //If by this time its too big just leave loop (will only get bigger)
                if (total + nums[j] > target) {
                    return;
                }
                //Making combinations (Curr represents the combos you are making from the decision tree)
                cur.push(nums[j]);
                // Run dfs to itterarte through the rest of the array
                dfs(j, cur, total + nums[j]);
                //Removes the number you just added so you can try the next one there (It alone nums always end up most right)
                cur.pop();
            }
        };

        dfs(0, [], 0);
        return res;
    }
}
    //Back tracking is like actually using info from a tree via dfs